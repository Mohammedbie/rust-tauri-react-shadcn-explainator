import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";

export function ComparisonCardStatus({
  isLoading,
  message,
}: {
  isLoading: boolean;
  message: string;
}) {
  return (
    <Card className="w-[min(90vw,48rem)]">
      <CardHeader>
        <CardTitle>Rust Comparison</CardTitle>
        {isLoading ? (
          <CardDescription className="flex items-center gap-2">
            <Spinner className="size-4" />
            Loading comparison data...
          </CardDescription>
        ) : (
          <CardDescription>Error: {message}</CardDescription>
        )}
      </CardHeader>
    </Card>
  );
}
