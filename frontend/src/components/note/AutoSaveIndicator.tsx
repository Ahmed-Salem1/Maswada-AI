import type { AutoSaveStatus } from "@/types";
import { CircleAlertIcon, CircleCheckIcon } from "lucide-react";

type Props = {
  autoSaveStatus: AutoSaveStatus;
};

export default function AutoSaveIndicator({ autoSaveStatus }: Props) {

  switch (autoSaveStatus) {
    case "unsaved":
      return (
        <div className="flex justify-between gap-2 items-center">
            <CircleAlertIcon className="size-5 text-orange-500" /> 
          <span className="text-sm text-orange-500"> Unsaved Changes </span>

        </div>
      );

    case "saving":
      return <span className="text-sm text-zinc-500"> Saving... </span>;

    case "saved":
      return (
        <div className="flex justify-between gap-2 items-center">
            <CircleCheckIcon className="size-5 text-green-500" /> 
          <span className="text-sm text-green-500"> Saved Successfully </span>
            
        </div>
      );
      
    case "initial":
    default:
      return null;
  }
}
