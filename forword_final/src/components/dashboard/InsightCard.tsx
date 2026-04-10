import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface InsightCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    positive: boolean;
  };
  className?: string;
}

export const InsightCard = ({ title, value, icon: Icon, trend, className }: InsightCardProps) => {
  return (
    <div className={cn("bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all", className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold text-foreground mt-2">{value}</p>
          {trend && (
            <p className={cn(
              "text-sm mt-2",
              trend.positive ? "text-accent" : "text-destructive"
            )}>
              {trend.value}
            </p>
          )}
        </div>
        <div className="p-3 bg-primary/10 rounded-lg">
          <Icon className="text-primary" size={24} />
        </div>
      </div>
    </div>
  );
};
