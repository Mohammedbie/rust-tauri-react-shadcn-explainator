import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ComparisonType } from "./comparison-table";

export function ComparisonTypeSelect({
  value,
  onChange,
}: {
  value: ComparisonType;
  onChange: (value: ComparisonType) => void;
}) {
  return (
    <div className="mt-4">
      <Select
        value={value}
        onValueChange={(option) => {
          if (option === "advantages_disadvantages" || option === "rust_vs_cpp") {
            onChange(option);
          }
        }}
      >
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="advantages_disadvantages">
            Rust Advantages & Disadvantages
          </SelectItem>
          <SelectItem value="rust_vs_cpp">Rust vs C++</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
