import { useEffect, useState, type ReactNode } from "react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getComparisonData } from "../services/explainer-service";
import type { ComparisonData } from "../types";
import { ComparisonCardStatus } from "./comparison-card-status";
import { ComparisonTable, type ComparisonType } from "./comparison-table";
import { ComparisonTypeSelect } from "./comparison-type-select";

interface ComparisonCardProps {
  next?: ReactNode;
}

export function ComparisonCard({ next }: ComparisonCardProps) {
  const [data, setData] = useState<ComparisonData | null>(null);
  const [selectedType, setSelectedType] = useState<ComparisonType>(
    "advantages_disadvantages"
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getComparisonData()
      .then(setData)
      .catch((reason: unknown) =>
        setError(
          reason instanceof Error ? reason.message : "Failed to load comparison data"
        )
      )
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading || error || !data) {
    return (
      <ComparisonCardStatus
        isLoading={isLoading}
        message={error || "No data available"}
      />
    );
  }

  return (
    <Card className="w-[min(90vw,48rem)]">
      <CardHeader>
        <CardTitle>Rust Comparison</CardTitle>
        <CardDescription>
          Select a comparison type to view the details
        </CardDescription>
        <ComparisonTypeSelect value={selectedType} onChange={setSelectedType} />
      </CardHeader>
      <ComparisonTable data={data} type={selectedType} />
      {next && <CardFooter>{next}</CardFooter>}
    </Card>
  );
}
