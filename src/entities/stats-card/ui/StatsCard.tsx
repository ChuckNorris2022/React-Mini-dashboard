import { Card } from "../../../shared/components/ui/card";
import { type LucideIcon } from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface StatsCardProps {
	title: string;
	value: string;
	description: string;
	icon: React.ElementType;
	trend: "up" | "down";
	trendValue: string;
}

export const StatsCard = ({
	title,
	value,
	description,
	icon: Icon,
	trend,
	trendValue,
}: StatsCardProps) => {
	return (
		<Card className="p-6 shadow-sm hover:shadow-md transition-shadow">
			<div className="flex items-center justify-between mb-4">
				<div className="p-2 bg-slate-100 rounded-lg">
					<Icon size={24} className="text-slate-700" />
				</div>
				<span
					className={cn(
						"text-xs font-medium px-2 py-1 rounded-full",
						trend === "up"
							? "bg-green-100 text-green-700"
							: "bg-red-100 text-red-700"
					)}>
					{trend === "up" ? "+" : "-"}
					{trendValue}%
				</span>
			</div>
			<div>
				<p className="text-sm text-slate-500 font-medium">{title}</p>
				<h3 className="text-2xl font-bold mt-1">{value}</h3>
				<p className="text-xs text-slate-400 mt-1">{description}</p>
			</div>
		</Card>
	);
};
