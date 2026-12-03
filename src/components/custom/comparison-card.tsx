import { useState, useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Spinner } from "@/components/ui/spinner";
import type { ComparisonData, ComparisonRow } from "@/features/rust-explainer";

type ComparisonType = "advantages_disadvantages" | "rust_vs_cpp";

interface ComparisonCardProps {
  next?: React.ReactNode;
}

export function ComparisonCard({ next }: ComparisonCardProps) {
  const [data, setData] = useState<ComparisonData | null>(null);
  const [selectedType, setSelectedType] = useState<ComparisonType>(
    "advantages_disadvantages"
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const comparisonData = await invoke<ComparisonData>("get_comparison_data");
        setData(comparisonData);
        setIsLoading(false);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load comparison data"
        );
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  if (isLoading) {
    return (
      <Card className="w-[min(90vw,48rem)]">
        <CardHeader>
          <CardTitle>Rust Comparison</CardTitle>
          <CardDescription className="flex items-center gap-2">
            <Spinner className="size-4" />
            Loading comparison data...
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (error || !data) {
    return (
      <Card className="w-[min(90vw,48rem)]">
        <CardHeader>
          <CardTitle>Rust Comparison</CardTitle>
          <CardDescription>Error: {error || "No data available"}</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const tableData =
    selectedType === "advantages_disadvantages"
      ? data.advantages_disadvantages
      : data.rust_vs_cpp;

  return (
    <Card className="w-[min(90vw,48rem)]">
      <CardHeader>
        <CardTitle>Rust Comparison</CardTitle>
        <CardDescription>
          Select a comparison type to view the details
        </CardDescription>
        <div className="mt-4">
          <Select value={selectedType} onValueChange={(value) => setSelectedType(value as ComparisonType)}>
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
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-32">Feature</TableHead>
                {selectedType === "advantages_disadvantages" ? (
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
              {tableData.map((row: ComparisonRow, index: number) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{row.label}</TableCell>
                  {selectedType === "advantages_disadvantages" ? (
                    <>
                      <TableCell className="text-sm">
                        {row.rust_pros || "—"}
                      </TableCell>
                      <TableCell className="text-sm">
                        {row.rust_cons || "—"}
                      </TableCell>
                    </>
                  ) : (
                    <>
                      <TableCell className="text-sm">
                        {row.rust_pros || "—"}
                      </TableCell>
                      <TableCell className="text-sm">
                        {row.cpp_value || "—"}
                      </TableCell>
                    </>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
      {next && <CardFooter>{next}</CardFooter>}
    </Card>
  );
}

