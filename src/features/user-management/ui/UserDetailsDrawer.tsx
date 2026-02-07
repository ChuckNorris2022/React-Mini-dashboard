import {
	X,
	MapPin,
	Phone,
	Globe,
	Building2,
	Mail,
	User as UserIcon,
} from "lucide-react";
import { type User } from "../../../entities/user/model/types";

interface UserDetailsDrawerProps {
	user: User | null;
	isOpen: boolean;
	onClose: () => void;
}

export const UserDetailsDrawer = ({
	user,
	isOpen,
	onClose,
}: UserDetailsDrawerProps) => {
	if (!user) return null;

	return (
		<>
			{/* Orqa fon (Overlay) */}
			<div
				className={`fixed inset-0 bg-slate-950/40 backdrop-blur-[2px] z-[60] transition-opacity duration-300 ${
					isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
				}`}
				onClick={onClose}
			/>

			{/* Panel (Drawer) */}
			<div
				className={`fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-slate-950 shadow-2xl z-[70] transform transition-transform duration-500 ease-out border-l border-slate-200 dark:border-slate-800 ${
					isOpen ? "translate-x-0" : "translate-x-full"
				}`}>
				<div className="p-8 h-full flex flex-col">
					{/* Yopish tugmasi */}
					<div className="flex justify-end mb-4">
						<button
							onClick={onClose}
							className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors text-slate-500">
							<X size={20} />
						</button>
					</div>

					{/* Profil asosiy qismi */}
					<div className="flex flex-col items-center text-center mb-10">
						<div className="w-24 h-24 rounded-[32px] bg-gradient-to-tr from-blue-600 to-indigo-400 flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-xl shadow-blue-500/20">
							{user.name.charAt(0)}
						</div>
						<h3 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
							{user.name}
						</h3>
						<p className="text-blue-500 font-medium text-sm mt-1 italic">
							@{user.username}
						</p>
					</div>

					{/* Ma'lumotlar ro'yxati */}
					<div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
						<InfoBlock
							icon={Mail}
							label="Email manzili"
							value={user.email}
							color="text-emerald-500"
						/>
						<InfoBlock
							icon={Phone}
							label="Telefon raqami"
							value={user.phone}
							color="text-amber-500"
						/>
						<InfoBlock
							icon={Globe}
							label="Veb-sayt"
							value={user.website}
							color="text-sky-500"
						/>
						<InfoBlock
							icon={Building2}
							label="Ish joyi"
							value={user.company.name}
							color="text-purple-500"
						/>
						<InfoBlock
							icon={MapPin}
							label="Yashash manzili"
							value={`${user.address.city}, ${user.address.street}`}
							color="text-rose-500"
						/>
					</div>

					<div className="mt-auto pt-6">
						<button
							onClick={onClose}
							className="w-full py-4 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 font-bold rounded-2xl hover:bg-slate-200 dark:hover:bg-slate-800 transition-all">
							Yopish
						</button>
					</div>
				</div>
			</div>
		</>
	);
};

// Kichik yordamchi komponent
const InfoBlock = ({ icon: Icon, label, value, color }: any) => (
	<div className="group p-4 rounded-2xl border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/30 hover:border-blue-200 dark:hover:border-blue-900/50 transition-all">
		<div className="flex items-center gap-4">
			<div
				className={`p-2.5 rounded-xl bg-white dark:bg-slate-900 shadow-sm ${color}`}>
				<Icon size={18} />
			</div>
			<div>
				<p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-0.5">
					{label}
				</p>
				<p className="text-sm font-bold text-slate-700 dark:text-slate-200">
					{value}
				</p>
			</div>
		</div>
	</div>
);
