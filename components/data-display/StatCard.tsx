import React from "react";
import Card from "@/components/ui/Card";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: {
    value: string;
    positive?: boolean;
  };
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
}) => {
  return (
    <Card className="p-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <h3 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
            {value}
          </h3>
        </div>

        {icon && (
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-green-900">
            {icon}
          </div>
        )}
      </div>

      {/* Footer */}
      {(subtitle || trend) && (
        <div className="mt-6 flex items-center justify-between">
          {subtitle ? (
            <p className="text-sm text-gray-500">
              {subtitle}
            </p>
          ) : (
            <span />
          )}

          {trend && (
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                trend.positive
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {trend.value}
            </span>
          )}
        </div>
      )}
    </Card>
  );
};

export default StatCard;