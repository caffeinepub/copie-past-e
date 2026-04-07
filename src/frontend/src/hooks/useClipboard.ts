import { useCallback, useState } from "react";
import { toast } from "sonner";

export function useClipboard() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copy = useCallback((text: string, id?: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        if (id) setCopiedId(id);
        toast.success("Copied to clipboard!", {
          duration: 2000,
          style: {
            background: "oklch(0.16 0 0)",
            border: "1px solid oklch(0.65 0.22 262 / 0.6)",
            color: "oklch(0.95 0 0)",
          },
        });
        setTimeout(() => setCopiedId(null), 2000);
      })
      .catch(() => {
        toast.error("Failed to copy");
      });
  }, []);

  return { copy, copiedId };
}
