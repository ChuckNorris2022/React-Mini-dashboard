import { createFileRoute } from "@tanstack/react-router";
import { User, Bell, Lock, Globe, Save } from "lucide-react";

export const Route = createFileRoute("/settings")({
	component: SettingsPage,
});

function SettingsPage() {
	return (
		<div className="p-8 max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 animate-fade-custom">
			{/* Sarlavha */}
			<div>
				<h1 className="text-3xl font-bold text-slate-900">Sozlamalar</h1>
				<p className="text-slate-500 mt-1">
					Hisobingiz va tizim sozlamalarini boshqaring.
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
				{/* Chap tomon: Menyu */}
				<div className="space-y-1">
					<SettingsTab icon={<User size={18} />} label="Profil" active />
					<SettingsTab icon={<Lock size={18} />} label="Xavfsizlik" />
					<SettingsTab icon={<Bell size={18} />} label="Bildirishnomalar" />
					<SettingsTab icon={<Globe size={18} />} label="Til va mintaqa" />
				</div>

				{/* O'ng tomon: Forma */}
				<div className="md:col-span-2 space-y-6 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
					<div className="space-y-4">
						<h2 className="text-lg font-semibold text-slate-900 border-b pb-4">
							Profil ma'lumotlari
						</h2>

						<div className="grid grid-cols-2 gap-4">
							<div className="space-y-2">
								<label className="text-sm font-medium text-slate-700">
									Ism
								</label>
								<input
									type="text"
									defaultValue="Muhammadjon"
									className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
								/>
							</div>
							<div className="space-y-2">
								<label className="text-sm font-medium text-slate-700">
									Familiya
								</label>
								<input
									type="text"
									defaultValue="Otabekov"
									className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
								/>
							</div>
						</div>

						<div className="space-y-2">
							<label className="text-sm font-medium text-slate-700">
								Email manzili
							</label>
							<input
								type="email"
								defaultValue="asilbek@example.com"
								className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
							/>
						</div>

						<div className="space-y-2">
							<label className="text-sm font-medium text-slate-700">
								Biografiya
							</label>
							<textarea
								rows={4}
								className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
								placeholder="O'zingiz haqingizda qisqacha..."
							/>
						</div>
					</div>

					<div className="flex justify-end pt-4">
						<button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-blue-200 active:scale-95">
							<Save size={18} />
							O'zgarishlarni saqlash
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}

function SettingsTab({
	icon,
	label,
	active = false,
}: {
	icon: any;
	label: string;
	active?: boolean;
}) {
	return (
		<div
			className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${active ? "bg-white text-blue-600 shadow-sm border border-slate-200" : "text-slate-500 hover:bg-slate-100"}`}>
			{icon}
			<span className="font-medium text-sm">{label}</span>
		</div>
	);
}
