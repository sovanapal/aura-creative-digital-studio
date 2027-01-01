import { FormEvent, useCallback, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ExternalLink,
  LogOut,
  Mail,
  MailOpen,
  Plus,
  RefreshCw,
  Search,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import {
  clearAccessToken,
  googleSignIn,
  initAuth,
  logout,
} from '../lib/gmailAuth';
import {
  createGmailDraft,
  GmailApiError,
  GmailLabel,
  GmailMessageSummary,
  listGmailLabels,
  listGmailMessages,
  modifyMessageLabels,
  sendGmailMessage,
  trashGmailMessage,
} from '../lib/gmailApi';
import { GoogleSignInButton } from './GoogleSignInButton';
import { GmailConfirmModal } from './GmailConfirmModal';

export interface GmailImportDraft {
  title: string;
  description: string;
  websiteUrl: string;
}

export interface GmailComposePrefill {
  to?: string;
  subject: string;
  body: string;
}

interface GmailViewProps {
  onImportAsDiscovery: (draft: GmailImportDraft) => void;
  composePrefill: GmailComposePrefill | null;
  onClearComposePrefill: () => void;
  onNotify: (message: string) => void;
}

interface PendingConfirm {
  title: string;
  description: string;
  details?: { label: string; value: string }[];
  confirmLabel: string;
  destructive?: boolean;
  action: () => Promise<void>;
}

const SYSTEM_LABELS = [
  { id: 'INBOX', label: 'Inbox' },
  { id: 'STARRED', label: 'Starred' },
  { id: 'SENT', label: 'Sent' },
  { id: 'DRAFT', label: 'Drafts' },
  { id: 'ALL', label: 'All Mail' },
];

function formatDate(timestamp: number): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
    }).format(new Date(timestamp));
  } catch {
    return '';
  }
}

export function GmailView({
  onImportAsDiscovery,
  composePrefill,
  onClearComposePrefill,
  onNotify,
}: GmailViewProps) {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [selectedLabel, setSelectedLabel] = useState<string>('INBOX');
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [labels, setLabels] = useState<GmailLabel[]>([]);
  const [messages, setMessages] = useState<GmailMessageSummary[]>([]);
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [composeOpen, setComposeOpen] = useState(false);
  const [composeTo, setComposeTo] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');
  const [composeError, setComposeError] = useState<string | null>(null);

  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirm | null>(null);
  const [isConfirmBusy, setIsConfirmBusy] = useState(false);

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (composePrefill) {
      setComposeTo(composePrefill.to ?? '');
      setComposeSubject(composePrefill.subject);
      setComposeBody(composePrefill.body);
      setComposeError(null);
      setComposeOpen(true);
      onClearComposePrefill();
    }
  }, [composePrefill, onClearComposePrefill]);

  const handleApiError = useCallback((err: unknown) => {
    if (err instanceof GmailApiError && err.status === 401) {
      clearAccessToken();
      setToken(null);
      setNeedsAuth(true);
      setAuthNotice('Your Gmail session expired. Please sign in again to continue.');
      return;
    }
    setErrorMessage(
      err instanceof Error ? err.message : 'Unable to reach Gmail right now.'
    );
  }, []);

  const loadMailbox = useCallback(
    async (accessToken: string, labelId: string, query: string) => {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const [fetchedMessages, fetchedLabels] = await Promise.all([
          listGmailMessages(accessToken, { labelId, query, maxResults: 15 }),
          listGmailLabels(accessToken).catch(() => []),
        ]);
        setMessages(fetchedMessages);
        if (fetchedLabels.length > 0) {
          setLabels(fetchedLabels.filter((l) => l.type === 'user'));
        }
        setSelectedMessageId((prev) =>
          prev && fetchedMessages.some((m) => m.id === prev)
            ? prev
            : fetchedMessages[0]?.id ?? null
        );
      } catch (err) {
        handleApiError(err);
      } finally {
        setIsLoading(false);
      }
    },
    [handleApiError]
  );

  useEffect(() => {
    if (!token || needsAuth) return;
    void loadMailbox(token, selectedLabel, activeQuery);
  }, [token, needsAuth, selectedLabel, activeQuery, loadMailbox]);

  const handleSignIn = async () => {
    setIsLoggingIn(true);
    setAuthNotice(null);
    try {
      const result = await googleSignIn();
      setUser(result.user);
      setToken(result.accessToken);
      setNeedsAuth(false);
    } catch {
      setAuthNotice(
        'Sign-in was cancelled or blocked. Please allow pop-ups and try again.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setUser(null);
    setToken(null);
    setNeedsAuth(true);
    setMessages([]);
    setLabels([]);
    setSelectedMessageId(null);
    setComposeOpen(false);
    onNotify('Disconnected Gmail');
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setActiveQuery(searchInput.trim());
  };

  const runConfirmed = async () => {
    if (!pendingConfirm) return;
    setIsConfirmBusy(true);
    try {
      await pendingConfirm.action();
      setPendingConfirm(null);
    } catch (err) {
      setPendingConfirm(null);
      handleApiError(err);
    } finally {
      setIsConfirmBusy(false);
    }
  };

  const handleRequestSend = (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    const to = composeTo.trim();
    const subject = composeSubject.trim();
    const body = composeBody.trim();

    if (!to || !to.includes('@')) {
      setComposeError('Enter a valid recipient email address.');
      return;
    }
    if (!subject) {
      setComposeError('Enter a subject line before sending.');
      return;
    }
    if (!body) {
      setComposeError('Write a message before sending.');
      return;
    }
    setComposeError(null);

    setPendingConfirm({
      title: 'Send this email via Gmail?',
      description: 'This will send the message immediately from your connected Gmail account.',
      details: [
        { label: 'To', value: to },
        { label: 'Subject', value: subject },
        { label: 'Preview', value: body },
      ],
      confirmLabel: 'Confirm & Send',
      action: async () => {
        await sendGmailMessage(token, { to, subject, body });
        setComposeOpen(false);
        setComposeTo('');
        setComposeSubject('');
        setComposeBody('');
        onNotify(`Email sent to ${to}`);
        void loadMailbox(token, selectedLabel, activeQuery);
      },
    });
  };

  const handleRequestSaveDraft = () => {
    if (!token) return;
    const to = composeTo.trim();
    const subject = composeSubject.trim() || '(Draft from Tech Discovery Hub)';
    const body = composeBody.trim();

    setPendingConfirm({
      title: 'Save email draft to Gmail?',
      description: 'This will create a new draft inside your Gmail Drafts folder.',
      details: [
        { label: 'To', value: to || '(No recipient)' },
        { label: 'Subject', value: subject },
      ],
      confirmLabel: 'Save Draft',
      action: async () => {
        await createGmailDraft(token, { to, subject, body });
        setComposeOpen(false);
        onNotify('Saved draft to Gmail');
        if (selectedLabel === 'DRAFT') {
          void loadMailbox(token, selectedLabel, activeQuery);
        }
      },
    });
  };

  const handleRequestToggleRead = (msg: GmailMessageSummary) => {
    if (!token) return;
    const markAsRead = msg.isUnread;
    setPendingConfirm({
      title: markAsRead ? 'Mark message as read?' : 'Mark message as unread?',
      description: `Update read status for "${msg.subject}" in Gmail.`,
      confirmLabel: markAsRead ? 'Mark read' : 'Mark unread',
      action: async () => {
        await modifyMessageLabels(
          token,
          msg.id,
          markAsRead ? [] : ['UNREAD'],
          markAsRead ? ['UNREAD'] : []
        );
        setMessages((prev) =>
          prev.map((m) =>
            m.id === msg.id ? { ...m, isUnread: !markAsRead } : m
          )
        );
        onNotify(markAsRead ? 'Marked as read' : 'Marked as unread');
      },
    });
  };

  const handleRequestTrash = (msg: GmailMessageSummary) => {
    if (!token) return;
    setPendingConfirm({
      title: 'Move email to Trash?',
      description: 'This moves the message to your Gmail Trash folder.',
      details: [
        { label: 'From', value: msg.from },
        { label: 'Subject', value: msg.subject },
      ],
      confirmLabel: 'Move to Trash',
      destructive: true,
      action: async () => {
        await trashGmailMessage(token, msg.id);
        setMessages((prev) => prev.filter((m) => m.id !== msg.id));
        setSelectedMessageId((prev) => (prev === msg.id ? null : prev));
        onNotify('Moved message to Gmail Trash');
      },
    });
  };

  const handleImportEmail = (msg: GmailMessageSummary) => {
    const cleanSubject = msg.subject
      .replace(/^(re|fwd|fw):\s*/i, '')
      .trim()
      .slice(0, 80);
    onImportAsDiscovery({
      title: cleanSubject || 'Email discovery',
      description: msg.bodyText.slice(0, 500),
      websiteUrl: msg.extractedUrls[0] ?? '',
    });
  };

  const activeMessage =
    messages.find((m) => m.id === selectedMessageId) ?? messages[0] ?? null;

  if (isCheckingAuth) {
    return (
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-20 text-center">
        <p className="text-sm text-[#5C614D] dark:text-[#B6B5A3]">
          Checking Gmail connection…
        </p>
      </div>
    );
  }

  if (needsAuth) {
    return (
      <div className="mx-auto max-w-2xl px-5 sm:px-8 py-14 sm:py-20 pb-28 md:pb-20">
        <div className="rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] p-8 sm:p-10 text-center space-y-6">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DDE2C8] dark:bg-[#313626] text-[#373B2C] dark:text-[#ECEAD9]">
            <Mail className="h-6 w-6" strokeWidth={1.75} />
          </div>

          <div className="space-y-2.5">
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
              Connect Gmail
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#5C614D] dark:text-[#B6B5A3] max-w-md mx-auto">
              Sign in with Google to search your real Gmail inbox, import newsletter and project links straight into Tech Discovery Hub, and share discoveries by email or draft.
            </p>
          </div>

          {authNotice && (
            <p
              role="alert"
              className="rounded-xl border border-[#9F3E32]/30 bg-[#9F3E32]/8 px-4 py-2.5 text-xs text-[#9F3E32] dark:text-[#EA8A7C]"
            >
              {authNotice}
            </p>
          )}

          <div className="pt-1 flex justify-center">
            <GoogleSignInButton
              onClick={handleSignIn}
              disabled={isLoggingIn}
              label={isLoggingIn ? 'Signing in…' : 'Sign in with Google'}
            />
          </div>

          <p className="text-xs text-[#5C614D] dark:text-[#B6B5A3]">
            Access tokens stay in memory only for your active session and are cleared on sign-out.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-8 sm:pt-10 pb-24 md:pb-16 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[#5C614D] dark:text-[#B6B5A3]">
            Connected as {user?.email ?? 'Google account'}
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
            Gmail
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setComposeError(null);
              setComposeOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-[#858B58] dark:bg-[#A9B176] px-4 py-2 text-sm font-medium text-white dark:text-[#1D2011] hover:bg-[#6D7344] dark:hover:bg-[#BCC38C] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Send className="h-4 w-4" />
            Compose
          </button>
          <button
            type="button"
            onClick={() => token && void loadMailbox(token, selectedLabel, activeQuery)}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] px-3.5 py-2 text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] px-3.5 py-2 text-sm font-medium text-[#5C614D] dark:text-[#B6B5A3] hover:text-[#373B2C] dark:hover:text-[#ECEAD9] transition-colors cursor-pointer whitespace-nowrap"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </div>

      {/* Compose Panel */}
      {composeOpen && (
        <form
          onSubmit={handleRequestSend}
          className="rounded-2xl border border-[#858B58]/50 dark:border-[#A9B176]/50 bg-white dark:bg-[#1F221A] p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
              Compose email
            </h2>
            <button
              type="button"
              onClick={() => setComposeOpen(false)}
              aria-label="Close composer"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#5C614D] dark:text-[#B6B5A3] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {composeError && (
            <p
              role="alert"
              className="rounded-lg border border-[#9F3E32]/30 bg-[#9F3E32]/8 px-3 py-2 text-xs text-[#9F3E32] dark:text-[#EA8A7C]"
            >
              {composeError}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <input
              type="email"
              value={composeTo}
              onChange={(e) => setComposeTo(e.target.value)}
              placeholder="Recipient email (to@example.com)"
              aria-label="Recipient email"
              className="w-full rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] bg-[#F7F5E8] dark:bg-[#161812] px-3.5 py-2.5 text-sm text-[#373B2C] dark:text-[#ECEAD9] focus:border-[#858B58] focus:outline-none"
            />
            <input
              type="text"
              value={composeSubject}
              onChange={(e) => setComposeSubject(e.target.value)}
              placeholder="Subject"
              aria-label="Email subject"
              className="w-full rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] bg-[#F7F5E8] dark:bg-[#161812] px-3.5 py-2.5 text-sm text-[#373B2C] dark:text-[#ECEAD9] focus:border-[#858B58] focus:outline-none"
            />
          </div>

          <textarea
            rows={5}
            value={composeBody}
            onChange={(e) => setComposeBody(e.target.value)}
            placeholder="Write your message or share a discovery…"
            aria-label="Email body"
            className="w-full rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] bg-[#F7F5E8] dark:bg-[#161812] px-3.5 py-2.5 text-sm text-[#373B2C] dark:text-[#ECEAD9] focus:border-[#858B58] focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={handleRequestSaveDraft}
              className="rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] px-4 py-2 text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] transition-colors cursor-pointer"
            >
              Save draft
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#858B58] dark:bg-[#A9B176] px-5 py-2 text-sm font-medium text-white dark:text-[#1D2011] hover:bg-[#6D7344] dark:hover:bg-[#BCC38C] transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Review & Send
            </button>
          </div>
        </form>
      )}

      {/* Search + Label Controls */}
      <div className="space-y-3">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C614D] dark:text-[#B6B5A3]" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search Gmail (e.g. from:github, newsletter, rust)…"
              aria-label="Search Gmail messages"
              className="w-full rounded-xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] py-2.5 pl-10 pr-4 text-sm text-[#373B2C] dark:text-[#ECEAD9] focus:border-[#858B58] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] px-4 py-2.5 text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] transition-colors cursor-pointer whitespace-nowrap"
          >
            Search
          </button>
        </form>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {SYSTEM_LABELS.map((item) => {
            const active = selectedLabel === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedLabel(item.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#DDE2C8] dark:bg-[#313626] text-[#373B2C] dark:text-[#ECEAD9]'
                    : 'border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] text-[#5C614D] dark:text-[#B6B5A3]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          {labels.slice(0, 6).map((label) => {
            const active = selectedLabel === label.id;
            return (
              <button
                key={label.id}
                type="button"
                onClick={() => setSelectedLabel(label.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#DDE2C8] dark:bg-[#313626] text-[#373B2C] dark:text-[#ECEAD9]'
                    : 'border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] text-[#5C614D] dark:text-[#B6B5A3]'
                }`}
              >
                {label.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Error State */}
      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-[#9F3E32]/35 bg-[#9F3E32]/8 px-4 py-3 flex flex-wrap items-center justify-between gap-3"
        >
          <p className="text-sm text-[#9F3E32] dark:text-[#EA8A7C]">{errorMessage}</p>
          <button
            type="button"
            onClick={() => token && void loadMailbox(token, selectedLabel, activeQuery)}
            className="text-xs font-semibold text-[#9F3E32] dark:text-[#EA8A7C] underline cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading Skeletons */}
      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-3">
            {[1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="h-24 rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-[#EFECE0]/70 dark:bg-[#1F221A] animate-pulse"
              />
            ))}
          </div>
          <div className="hidden lg:block lg:col-span-7 h-96 rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-[#EFECE0]/70 dark:bg-[#1F221A] animate-pulse" />
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] px-6 py-16 text-center space-y-2">
          <Mail className="mx-auto h-8 w-8 text-[#858B58] dark:text-[#A9B176]" strokeWidth={1.6} />
          <h2 className="font-display text-2xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
            No messages found
          </h2>
          <p className="text-sm text-[#5C614D] dark:text-[#B6B5A3]">
            {activeQuery
              ? `No Gmail messages match “${activeQuery}” in this view.`
              : 'This Gmail label is currently empty.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Message List */}
          <div className="lg:col-span-5 space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
            {messages.map((msg) => {
              const selected = activeMessage?.id === msg.id;
              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => setSelectedMessageId(msg.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-colors cursor-pointer space-y-1.5 ${
                    selected
                      ? 'border-[#858B58] dark:border-[#A9B176] bg-[#DDE2C8]/50 dark:bg-[#313626]/70'
                      : 'border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] hover:border-[#858B58]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5C614D] dark:text-[#B6B5A3]">
                    <span className="truncate font-medium">
                      {msg.from}
                      {msg.isUnread ? ' · Unread' : ''}
                    </span>
                    <span className="tabular-nums shrink-0">{formatDate(msg.timestamp)}</span>
                  </div>
                  <p
                    className={`text-sm truncate ${
                      msg.isUnread
                        ? 'font-semibold text-[#373B2C] dark:text-[#ECEAD9]'
                        : 'font-medium text-[#373B2C]/90 dark:text-[#ECEAD9]/90'
                    }`}
                  >
                    {msg.subject}
                  </p>
                  <p className="text-xs text-[#5C614D] dark:text-[#B6B5A3] line-clamp-2">
                    {msg.snippet}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Message Reader */}
          {activeMessage && (
            <article className="lg:col-span-7 rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#1F221A] p-6 space-y-5">
              <div className="space-y-2 border-b border-[#D5D7C6] dark:border-[#383C2E] pb-4">
                <p className="text-xs text-[#5C614D] dark:text-[#B6B5A3]">
                  From: {activeMessage.from}
                  {activeMessage.date ? ` · ${activeMessage.date}` : ''}
                </p>
                <h2 className="font-display text-2xl font-medium text-[#373B2C] dark:text-[#ECEAD9] break-words">
                  {activeMessage.subject}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleImportEmail(activeMessage)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#858B58] dark:bg-[#A9B176] px-4 py-2 text-xs sm:text-sm font-medium text-white dark:text-[#1D2011] hover:bg-[#6D7344] dark:hover:bg-[#BCC38C] transition-colors cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Save as Discovery
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestToggleRead(activeMessage)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] transition-colors cursor-pointer"
                >
                  <MailOpen className="h-4 w-4" />
                  {activeMessage.isUnread ? 'Mark read' : 'Mark unread'}
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestTrash(activeMessage)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#9F3E32]/35 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#9F3E32] dark:text-[#EA8A7C] hover:bg-[#9F3E32]/10 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                  Trash
                </button>
              </div>

              <div className="text-sm leading-relaxed text-[#373B2C] dark:text-[#ECEAD9] whitespace-pre-wrap break-words max-h-[380px] overflow-y-auto">
                {activeMessage.bodyText || 'This message has no readable text content.'}
              </div>

              {activeMessage.extractedUrls.length > 0 && (
                <div className="border-t border-[#D5D7C6] dark:border-[#383C2E] pt-4 space-y-2">
                  <p className="text-xs font-semibold text-[#5C614D] dark:text-[#B6B5A3]">
                    Links found in message
                  </p>
                  <ul className="space-y-1.5">
                    {activeMessage.extractedUrls.map((url) => (
                      <li key={url}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-[#6D7344] dark:text-[#A9B176] hover:underline break-all"
                        >
                          <span>{url}</span>
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          )}
        </div>
      )}

      {pendingConfirm && (
        <GmailConfirmModal
          title={pendingConfirm.title}
          description={pendingConfirm.description}
          details={pendingConfirm.details}
          confirmLabel={pendingConfirm.confirmLabel}
          destructive={pendingConfirm.destructive}
          isBusy={isConfirmBusy}
          onConfirm={() => void runConfirmed()}
          onCancel={() => setPendingConfirm(null)}
        />
      )}
    </div>
  );
}
