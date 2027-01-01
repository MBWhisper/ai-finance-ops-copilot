import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: number;
  format?: "currency" | "percent" | "number";
  change?: number;
  /** true when a decrease is good (e.g. churn) — flips the change colour */
  invertChange?: boolean;
  /** unit shown after the change value; churn changes are percentage points */
  changeUnit?: "%" | "pp";
  icon?: React.ReactNode;
}

export function KPICard({ title, value, format = "currency", change, invertChange = false, changeUnit = "%", icon }: KPICardProps) {
  const displayValue =
    format === "currency"
      ? formatCurrency(value)
      : format === "percent"
        ? `${value.toFixed(2)}%`
        : value.toLocaleString();

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{displayValue}</div>
        {change !== undefined && (
          <p
            className={`text-xs ${(invertChange ? change <= 0 : change >= 0) ? "text-green-600" : "text-red-600"}`}
          >
            {change >= 0 ? "+" : ""}
            {change.toFixed(1)}{changeUnit} from last month
          </p>
        )}
      </CardContent>
    </Card>
  );
}
