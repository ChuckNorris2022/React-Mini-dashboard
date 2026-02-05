import { Link } from "@tanstack/react-router";
import { LayoutDashboard, Settings } from "lucide-react"; // Ikonkalar uchun

export const Sidebar = () => {
	return (
		<aside className="w-64 border-r border-slate-200 h-screen p-4 flex flex-col gap-2 bg-white">
			<div className="font-bold text-xl mb-6 px-3">My App</div>

			<nav className="flex flex-col gap-1">
				{/* Dashboard havolasi */}
				<Link
					to="/"
					activeProps={{ className: "bg-blue-50 text-blue-600 font-medium" }}
					className="p-3 rounded-xl flex items-center gap-3 text-slate-600 hover:bg-slate-50 transition-colors">
					<LayoutDashboard size={20} />
					Asosiy sahifa
				</Link>

				{/* Sozlamalar havolasi */}
				<Link
					to="/settings"
					activeProps={{ className: "bg-blue-50 text-blue-600 font-medium" }}
					className="p-3 rounded-xl flex items-center gap-3 text-slate-600 hover:bg-slate-50 transition-colors">
					<Settings size={20} />
					Sozlamalar
				</Link>
			</nav>
		</aside>
	);
};
