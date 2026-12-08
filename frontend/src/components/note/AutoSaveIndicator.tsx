import type { AutoSaveStatus } from "@/types";
import { CircleAlertIcon } from "lucide-react";

type Props = {
  autoSaveStatus: AutoSaveStatus;
};

export default function AutoSaveIndicator({ autoSaveStatus }: Props) {
  switch (autoSaveStatus) {
    case "unsaved":
      return <span className="text-sm text-orange-500"><CircleAlertIcon /> Unsaved Changes </span>;
    case "saving":
      return <span className="text-sm text-zinc-500"> Saving... </span>;
    case "saved":
      return <span className="text-sm text-green-500"> Saved Successfully </span>;
    case "initial":
      default:
        return null
  }
}
