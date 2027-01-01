const GMAIL_BASE = 'https://gmail.googleapis.com/gmail/v1/users/me';

export class GmailApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'GmailApiError';
    this.status = status;
  }
}

export interface GmailHeader {
  name: string;
  value: string;
}

export interface GmailPayloadPart {
  mimeType?: string;
  body?: { data?: string; size?: number };
  headers?: GmailHeader[];
  parts?: GmailPayloadPart[];
}

export interface GmailMessageRaw {
  id: string;
  threadId: string;
  labelIds?: string[];
  snippet?: string;
  internalDate?: string;
  payload?: GmailPayloadPart;
}

export interface GmailMessageSummary {
  id: string;
  threadId: string;
  subject: string;
  from: string;
  to: string;
  date: string;
  timestamp: number;
  snippet: string;
  bodyText: string;
  labelIds: string[];
  isUnread: boolean;
  extractedUrls: string[];
}

export interface GmailLabel {
  id: string;
  name: string;
  type?: string;
}

function decodeBase64Url(input: string): string {
  try {
    const base64 = input.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder('utf-8').decode(bytes);
  } catch {
    return '';
  }
}

function encodeBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function htmlToPlainText(html: string): string {
  try {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    doc.querySelectorAll('script, style').forEach((el) => el.remove());
    return (doc.body.textContent ?? '').replace(/\n{3,}/g, '\n\n').trim();
  } catch {
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }
}

function extractBodyText(part?: GmailPayloadPart): string {
  if (!part) return '';
  if (part.mimeType === 'text/plain' && part.body?.data) {
    return decodeBase64Url(part.body.data).trim();
  }
  if (part.parts && part.parts.length > 0) {
    const plainPart = findPart(part.parts, 'text/plain');
    if (plainPart?.body?.data) {
      return decodeBase64Url(plainPart.body.data).trim();
    }
    const htmlPart = findPart(part.parts, 'text/html');
    if (htmlPart?.body?.data) {
      return htmlToPlainText(decodeBase64Url(htmlPart.body.data));
    }
  }
  if (part.mimeType === 'text/html' && part.body?.data) {
    return htmlToPlainText(decodeBase64Url(part.body.data));
  }
  if (part.body?.data) {
    return decodeBase64Url(part.body.data).trim();
  }
  return '';
}

function findPart(parts: GmailPayloadPart[], mimeType: string): GmailPayloadPart | undefined {
  for (const part of parts) {
    if (part.mimeType === mimeType && part.body?.data) {
      return part;
    }
    if (part.parts) {
      const nested = findPart(part.parts, mimeType);
      if (nested) return nested;
    }
  }
  return undefined;
}

function getHeader(headers: GmailHeader[] | undefined, name: string): string {
  if (!headers) return '';
  const match = headers.find((h) => h.name.toLowerCase() === name.toLowerCase());
  return match?.value ?? '';
}

function extractSafeUrls(text: string): string[] {
  const matches = text.match(/https?:\/\/[^\s<>"')\]}]+/gi) ?? [];
  const cleaned = matches
    .map((u) => u.replace(/[.,;:!?]+$/, ''))
    .filter((u) => {
      try {
        const parsed = new URL(u);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
      } catch {
        return false;
      }
    });
  return Array.from(new Set(cleaned)).slice(0, 6);
}

function toSummary(raw: GmailMessageRaw): GmailMessageSummary {
  const headers = raw.payload?.headers;
  const subject = getHeader(headers, 'Subject') || '(No subject)';
  const from = getHeader(headers, 'From') || 'Unknown sender';
  const to = getHeader(headers, 'To');
  const dateHeader = getHeader(headers, 'Date');
  const timestamp = Number(raw.internalDate) || Date.parse(dateHeader) || Date.now();
  const bodyText = extractBodyText(raw.payload) || raw.snippet || '';
  const labelIds = raw.labelIds ?? [];

  return {
    id: raw.id,
    threadId: raw.threadId,
    subject,
    from,
    to,
    date: dateHeader,
    timestamp,
    snippet: raw.snippet ?? '',
    bodyText,
    labelIds,
    isUnread: labelIds.includes('UNREAD'),
    extractedUrls: extractSafeUrls(bodyText),
  };
}

async function gmailFetch<T>(
  accessToken: string,
  path: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${GMAIL_BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  if (!res.ok) {
    let message = `Gmail request failed (${res.status}).`;
    try {
      const errBody = await res.json();
      if (errBody?.error?.message) {
        message = errBody.error.message;
      }
    } catch {
      // Keep default status message
    }
    throw new GmailApiError(message, res.status);
  }

  if (res.status === 204) {
    return undefined as T;
  }
  return (await res.json()) as T;
}

export async function listGmailLabels(accessToken: string): Promise<GmailLabel[]> {
  const data = await gmailFetch<{ labels?: GmailLabel[] }>(accessToken, '/labels');
  return data.labels ?? [];
}

export async function listGmailMessages(
  accessToken: string,
  options: { query?: string; labelId?: string; maxResults?: number }
): Promise<GmailMessageSummary[]> {
  const params = new URLSearchParams();
  params.set('maxResults', String(options.maxResults ?? 15));
  if (options.query?.trim()) {
    params.set('q', options.query.trim());
  }
  if (options.labelId && options.labelId !== 'ALL') {
    params.set('labelIds', options.labelId);
  }

  const listData = await gmailFetch<{ messages?: { id: string }[] }>(
    accessToken,
    `/messages?${params.toString()}`
  );

  const ids = (listData.messages ?? []).map((m) => m.id);
  if (ids.length === 0) return [];

  const details = await Promise.all(
    ids.map((id) => gmailFetch<GmailMessageRaw>(accessToken, `/messages/${id}?format=full`))
  );

  return details.map(toSummary).sort((a, b) => b.timestamp - a.timestamp);
}

function buildMimeMessage(params: { to: string; subject: string; body: string }): string {
  const safeTo = params.to.replace(/[\r\n]+/g, '').trim();
  const safeSubject = params.subject.replace(/[\r\n]+/g, '').trim();
  const encodedSubject = `=?UTF-8?B?${btoa(
    String.fromCharCode(...new TextEncoder().encode(safeSubject))
  )}?=`;

  return [
    `To: ${safeTo}`,
    `Subject: ${encodedSubject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    params.body,
  ].join('\r\n');
}

export async function sendGmailMessage(
  accessToken: string,
  params: { to: string; subject: string; body: string }
): Promise<void> {
  const raw = encodeBase64Url(buildMimeMessage(params));
  await gmailFetch(accessToken, '/messages/send', {
    method: 'POST',
    body: JSON.stringify({ raw }),
  });
}

export async function createGmailDraft(
  accessToken: string,
  params: { to: string; subject: string; body: string }
): Promise<void> {
  const raw = encodeBase64Url(buildMimeMessage(params));
  await gmailFetch(accessToken, '/drafts', {
    method: 'POST',
    body: JSON.stringify({ message: { raw } }),
  });
}

export async function modifyMessageLabels(
  accessToken: string,
  messageId: string,
  addLabelIds: string[],
  removeLabelIds: string[]
): Promise<void> {
  await gmailFetch(accessToken, `/messages/${messageId}/modify`, {
    method: 'POST',
    body: JSON.stringify({ addLabelIds, removeLabelIds }),
  });
}

export async function trashGmailMessage(
  accessToken: string,
  messageId: string
): Promise<void> {
  await gmailFetch(accessToken, `/messages/${messageId}/trash`, {
    method: 'POST',
  });
}
