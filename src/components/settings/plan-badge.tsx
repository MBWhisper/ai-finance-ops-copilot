import { Badge } from "@/components/ui/badge";
import { PLANS, type PlanKey } from "@/lib/constants";

const planColors: Record<PlanKey, "default" | "success" | "warning"> = {
  free: "default",
  founder: "success",
  growth: "warning",
};

export function PlanBadge({ plan }: { plan: PlanKey }) {
  const config = PLANS[plan] ?? PLANS.free;
  return (
    <Badge variant={planColors[plan] ?? "default"}>
      {config.name} — ${config.price}/mo
    </Badge>
  );
}
