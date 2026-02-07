import { Link } from "@tanstack/react-router";
import { LayoutDashboard, Settings, Users, UserCircle } from "lucide-react";

export const Sidebar = () => {
	return (
		<aside className="w-72 min-h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-colors duration-500">
			{/* Logo qismi */}
			<div className="p-8">
				<div className="flex items-center gap-3">
					<div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
						<UserCircle className="text-white" size={24} />
					</div>
					<span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
						Admin Panel
					</span>
				</div>
			</div>

			{/* Navigatsiya menyusi */}
			<nav className="flex-1 px-4 space-y-2">
				<p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-4 mb-4">
					Asosiy menyu
				</p>

				{/* Dashboard Link */}
				<Link
					to="/"
					activeProps={{
						className:
							"bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 ring-1 ring-blue-100 dark:ring-blue-900/30",
					}}
					className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group">
					<LayoutDashboard
						size={22}
						className="group-hover:scale-110 transition-transform"
					/>
					<span className="font-semibold text-[15px]">Dashboard</span>
				</Link>

				{/* Profil Link (Masalan) */}
				<Link
					to="/profile"
					activeProps={{
						className:
							"bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 ring-1 ring-blue-100 dark:ring-blue-900/30",
					}}
					className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group">
					<Users
						size={22}
						className="group-hover:scale-110 transition-transform"
					/>
					<span className="font-semibold text-[15px]">Profil</span>
				</Link>

				{/* Settings Link */}
				<Link
					to="/settings"
					activeProps={{
						className:
							"bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 ring-1 ring-blue-100 dark:ring-blue-900/30",
					}}
					className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group">
					<Settings
						size={22}
						className="group-hover:scale-110 transition-transform"
					/>
					<span className="font-semibold text-[15px]">Sozlamalar</span>
				</Link>
			</nav>

			{/* Footer (Sidebar pastki qismi) */}
			<div className="p-6 border-t border-slate-50 dark:border-slate-800">
				<div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl flex items-center gap-3">
					<div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500" />
					<div className="overflow-hidden">
						<p className="text-xs font-bold text-slate-900 dark:text-white truncate">
							Premium Plan
						</p>
						<p className="text-[10px] text-slate-500 dark:text-slate-400">
							Cheksiz imkoniyatlar
						</p>
					</div>
				</div>
			</div>
		</aside>
	);
};
