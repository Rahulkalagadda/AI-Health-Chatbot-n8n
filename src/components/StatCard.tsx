import React from "react";

interface StatCardProps {
  number: string;
  label: string;
  color: "orange" | "green" | "red";
}

const StatCard: React.FC<StatCardProps> = ({ number, label, color }) => {
  const colorClasses = {
    orange: "text-health-secondary",
    green: "text-health-primary", 
    red: "text-health-emergency"
  };

  return (
    <div className="text-center">
      <h3 className={`text-4xl font-bold mb-2 ${colorClasses[color]}`}>
        {number}
      </h3>
      <p className="text-muted-foreground text-sm">
        {label}
      </p>
    </div>
  );
};

export default StatCard;