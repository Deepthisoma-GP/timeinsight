import { useEffect, useState } from "react";
import { CheckCircle, Clock3 } from "lucide-react";
import { awayReasons } from "./extensionData";

interface AwayReasonModalProps {
  open: boolean;
  title: string;
  description: string;
  initialReason?: string;
  submitLabel?: string;
  closeLabel?: string;
  onClose: () => void;
  onSubmit: (reason: string) => void;
}

const defaultReason = awayReasons[0] ?? "Break";

export function AwayReasonModal({
  open,
  title,
  description,
  initialReason,
  submitLabel = "Submit reason",
  closeLabel = "Cancel",
  onClose,
  onSubmit,
}: AwayReasonModalProps) {
  const [selectedReason, setSelectedReason] = useState(defaultReason);

  useEffect(() => {
    if (open) {
      setSelectedReason(initialReason ?? defaultReason);
    }
  }, [initialReason, open]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-[0_28px_90px_rgba(9,16,33,0.32)]">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF2E4] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FD4E59]">
          <Clock3 size={14} />
          Away From Browser
        </div>

        <h2 className="mt-4 text-2xl font-semibold text-[#161916]">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-[#6D7069]">{description}</p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {awayReasons.map((reason) => {
            const isSelected = selectedReason === reason;

            return (
              <button
                key={reason}
                type="button"
                onClick={() => setSelectedReason(reason)}
                className={`rounded-2xl border px-4 py-4 text-left text-sm transition ${
                  isSelected
                    ? "border-[#FD4E59] bg-[#FD4E59] text-white shadow-[0_16px_30px_rgba(253,78,89,0.18)]"
                    : "border-[#161916]/10 bg-[#FDF8F4] text-[#161916] hover:border-[#FD4E59]/30 hover:bg-[#FFF2E4]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{reason}</span>
                  {isSelected && <CheckCircle size={16} />}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-[#161916]/10 bg-white px-4 py-3 text-[#161916] transition hover:bg-[#F7F9FC]"
          >
            {closeLabel}
          </button>
          <button
            type="button"
            onClick={() => onSubmit(selectedReason)}
            className="rounded-2xl bg-[#FD4E59] px-4 py-3 text-white transition hover:bg-[#E54551]"
          >
            {submitLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
