import { ExternalLink } from "lucide-react";
import { openUrl } from "@tauri-apps/plugin-opener";

export function SourceLink({
  href,
  label,
  onError,
}: {
  href: string;
  label: string;
  onError: () => void;
}) {
  return (
    <a
      className="inline-flex items-center gap-1 underline underline-offset-4"
      href={href}
      onClick={(event) => {
        event.preventDefault();
        void openUrl(href).catch((error: unknown) => {
          console.error("Failed to open external link", error);
          onError();
        });
      }}
    >
      {label}<ExternalLink className="size-3" />
    </a>
  );
}
