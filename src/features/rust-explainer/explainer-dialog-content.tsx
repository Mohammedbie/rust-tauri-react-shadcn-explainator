import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ExplainerStep } from "./dtos/types";

export function DialogContent_({ step }: { step: ExplainerStep }) {
  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{step.detail_title}</DialogTitle>
        <DialogDescription>{step.detail_description}</DialogDescription>
      </DialogHeader>
    </DialogContent>
  );
}
