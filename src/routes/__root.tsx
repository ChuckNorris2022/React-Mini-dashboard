import { createRootRoute, Outlet } from "@tanstack/react-router";
import { Sidebar } from "@/widgets/sidebar/ui/Sidebar";
import { Header } from "@/widgets/header/ui/Header";

export const Route = createRootRoute({
	component: () => (
		<div className="flex min-h-screen bg-slate-50/50">
			<Sidebar />
			<div className="flex-1 flex flex-col">
				<Header />
				<main className="flex-1">
					<Outlet />
				</main>
			</div>
		</div>
	),
});
