import { Card } from "../../../shared/components/ui/card";
import { cn } from "@/shared/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatsCardProps {
	title: string;
	value: string | number;
	description?: string;
	icon: React.ElementType;
	trend: "up" | "down";
	trendValue: string;
	isLoading?: boolean; // Yangi qo'shilgan loading holati
}

export const StatsCard = ({
	title,
	value,
	description,
	icon: Icon,
	trend,
	trendValue,
	isLoading, // Destructuring qilib olamiz
}: StatsCardProps) => {
	// Yuklanish holati uchun Skeleton UI
	if (isLoading) {
		return (
			<Card className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[20px] animate-pulse">
				<div className="flex items-center justify-between gap-4">
					<div className="flex items-center gap-3">
						<div className="p-5 bg-slate-100 dark:bg-slate-800 rounded-xl w-10 h-10" />
						<div className="space-y-2">
							<div className="h-3 w-12 bg-slate-100 dark:bg-slate-800 rounded" />
							<div className="h-5 w-16 bg-slate-200 dark:bg-slate-700 rounded" />
						</div>
					</div>
					<div className="w-12 h-6 bg-slate-100 dark:bg-slate-800 rounded-lg" />
				</div>
				<div className="h-2 w-24 bg-slate-50 dark:bg-slate-800/50 mt-3 rounded" />
			</Card>
		);
	}

	return (
		<Card className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 rounded-[20px]">
			<div className="flex items-center justify-between gap-4">
				<div className="flex items-center gap-3">
					<div className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl transition-colors group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20">
						<Icon size={20} className="text-slate-700 dark:text-slate-300" />
					</div>
					<div>
						<p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
							{title}
						</p>
						<h3 className="text-xl font-extrabold text-slate-900 dark:text-white leading-none mt-1">
							{value}
						</h3>
					</div>
				</div>

				<div
					className={cn(
						"flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg shrink-0",
						trend === "up"
							? "bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400"
							: "bg-red-100 dark:bg-red-500/10 text-red-700 dark:text-red-400"
					)}>
					{trend === "up" ? (
						<TrendingUp size={12} />
					) : (
						<TrendingDown size={12} />
					)}
					<span>{trendValue}%</span>
				</div>
			</div>

			{description && (
				<p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2 line-clamp-1 italic">
					{description}
				</p>
			)}
		</Card>
	);
};
