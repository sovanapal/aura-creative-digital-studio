interface GmailConfirmModalProps {
  title: string;
  description: string;
  details?: { label: string; value: string }[];
  confirmLabel: string;
  destructive?: boolean;
  isBusy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function GmailConfirmModal({
  title,
  description,
  details,
  confirmLabel,
  destructive = false,
  isBusy = false,
  onConfirm,
  onCancel,
}: GmailConfirmModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={isBusy ? undefined : onCancel}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#D5D7C6] dark:border-[#383C2E] bg-[#F7F5E8] dark:bg-[#1F221A] p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-display text-xl font-medium text-[#373B2C] dark:text-[#ECEAD9]">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-[#5C614D] dark:text-[#B6B5A3]">
          {description}
        </p>

        {details && details.length > 0 && (
          <dl className="rounded-xl border border-[#D5D7C6] dark:border-[#383C2E] bg-white dark:bg-[#161812] p-3.5 space-y-2 text-xs">
            {details.map((row) => (
              <div key={row.label} className="space-y-0.5">
                <dt className="font-medium text-[#5C614D] dark:text-[#B6B5A3]">
                  {row.label}
                </dt>
                <dd className="text-[#373B2C] dark:text-[#ECEAD9] break-words line-clamp-3">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            disabled={isBusy}
            onClick={onCancel}
            className="min-h-[40px] rounded-lg border border-[#D5D7C6] dark:border-[#383C2E] px-4 py-2 text-sm font-medium text-[#373B2C] dark:text-[#ECEAD9] hover:bg-[#EFECE0] dark:hover:bg-[#282B21] transition-colors cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isBusy}
            onClick={onConfirm}
            className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors cursor-pointer disabled:opacity-60 ${
              destructive
                ? 'bg-[#9F3E32] hover:bg-[#843228]'
                : 'bg-[#858B58] dark:bg-[#A9B176] dark:text-[#1D2011] hover:bg-[#6D7344] dark:hover:bg-[#BCC38C]'
            }`}
          >
            {isBusy ? 'Working…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
