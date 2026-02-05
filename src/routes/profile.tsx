import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { User, Mail, Shield, Camera, Save } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/profile")({
	component: ProfilePage,
});

function ProfilePage() {
	const [user, setUser] = useState({
		name: "Administrator",
		email: "admin@company.uz",
		role: "Asosiy boshqaruvchi",
		avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
	});

	const handleSave = (e: React.FormEvent) => {
		e.preventDefault();
		toast.success("Profil ma'lumotlari saqlandi!");
	};

	return (
		<div className="p-8 max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
			<div className="flex items-center gap-6">
				<div className="relative group">
					<img
						src={user.avatar}
						alt="Avatar"
						className="w-24 h-24 rounded-3xl border-4 border-white shadow-xl bg-blue-50"
					/>
					<button className="absolute -bottom-2 -right-2 p-2 bg-blue-600 text-white rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-all">
						<Camera size={16} />
					</button>
				</div>
				<div>
					<h1 className="text-3xl font-bold text-slate-900">{user.name}</h1>
					<p className="text-slate-500 flex items-center gap-2">
						<Shield size={16} className="text-blue-600" />
						{user.role}
					</p>
				</div>
			</div>

			<form
				onSubmit={handleSave}
				className="grid gap-6 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
				<div className="space-y-2">
					<label className="text-sm font-semibold text-slate-700 ml-1">
						To'liq ism
					</label>
					<div className="relative">
						<User
							className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
							size={18}
						/>
						<input
							value={user.name}
							onChange={(e) => setUser({ ...user, name: e.target.value })}
							className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
						/>
					</div>
				</div>

				<div className="space-y-2">
					<label className="text-sm font-semibold text-slate-700 ml-1">
						Email manzili
					</label>
					<div className="relative">
						<Mail
							className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
							size={18}
						/>
						<input
							value={user.email}
							onChange={(e) => setUser({ ...user, email: e.target.value })}
							className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
						/>
					</div>
				</div>

				<button
					type="submit"
					className="flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-2xl font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200">
					<Save size={20} />
					O'zgarishlarni saqlash
				</button>
			</form>
		</div>
	);
}
