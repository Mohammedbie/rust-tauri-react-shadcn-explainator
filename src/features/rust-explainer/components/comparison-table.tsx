import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CardContent } from "@/components/ui/card";
import type { ComparisonData } from "../types";

export type ComparisonType = "advantages_disadvantages" | "rust_vs_cpp";

export function ComparisonTable({
  data,
  type,
}: {
  data: ComparisonData;
  type: ComparisonType;
}) {
  const rows =
    type === "advantages_disadvantages"
      ? data.advantages_disadvantages
      : data.rust_vs_cpp;

  return (
    <CardContent>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-32">Feature</TableHead>
              {type === "advantages_disadvantages" ? (
                <>
                  <TableHead className="min-w-48">Advantages</TableHead>
                  <TableHead className="min-w-48">Disadvantages</TableHead>
                </>
              ) : (
                <>
                  <TableHead className="min-w-48">Rust</TableHead>
                  <TableHead className="min-w-48">C++</TableHead>
                </>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{row.label}</TableCell>
                <TableCell className="text-sm">{row.rust_pros || "—"}</TableCell>
                <TableCell className="text-sm">
                  {type === "advantages_disadvantages"
                    ? row.rust_cons || "—"
                    : row.cpp_value || "—"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </CardContent>
  );
}
