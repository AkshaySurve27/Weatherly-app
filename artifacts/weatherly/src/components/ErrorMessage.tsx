import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onDismiss: () => void;
}

export function ErrorMessage({ message, onDismiss }: ErrorMessageProps) {
  return (
    <div
      data-testid="error-message"
      className="flex items-start gap-3 p-4 rounded-2xl bg-red-500/20 border border-red-400/30 backdrop-blur"
    >
      <AlertCircle size={18} className="text-red-300 flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-red-100 text-sm font-medium">{message}</p>
      </div>
      <button
        data-testid="button-dismiss-error"
        onClick={onDismiss}
        className="text-red-300/60 hover:text-red-300 transition-colors"
        title="Dismiss"
      >
        <RefreshCw size={14} />
      </button>
    </div>
  );
}
