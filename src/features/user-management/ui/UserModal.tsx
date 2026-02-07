// src/features/user-management/ui/UserModal.tsx
import { useEffect, useState } from "react";
import { X, User, Mail, Save } from "lucide-react";
import { type User as UserType } from "../../../entities/user/model/types";

interface UserModalProps {
	isOpen: boolean;
	onClose: () => void;
	onSubmit: (data: { name: string; email: string }) => void;
	selectedUser: UserType | null;
	isPending: boolean;
}

export const UserModal = ({
	isOpen,
	onClose,
	onSubmit,
	selectedUser,
	isPending,
}: UserModalProps) => {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");

	useEffect(() => {
		if (selectedUser) {
			setName(selectedUser.name);
			setEmail(selectedUser.email);
		} else {
			setName("");
			setEmail("");
		}
	}, [selectedUser, isOpen]);

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
			{/* Backdrop (Orqa fon xiralashishi) */}
			<div
				className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
				onClick={onClose}
			/>

			{/* Modal Content */}
			<div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[32px] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all transform scale-100">
				{/* Header */}
				<div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/30">
					<h2 className="text-xl font-bold text-slate-900 dark:text-white">
						{selectedUser ? "Ma'lumotlarni tahrirlash" : "Yangi foydalanuvchi"}
					</h2>
					<button
						onClick={onClose}
						className="p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 transition-colors">
						<X size={20} />
					</button>
				</div>

				{/* Form */}
				<form
					onSubmit={(e) => {
						e.preventDefault();
						onSubmit({ name, email });
					}}
					className="p-8 space-y-5">
					<div className="space-y-2">
						<label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">
							F.I.SH
						</label>
						<div className="relative">
							<User
								className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
								size={18}
							/>
							<input
								required
								value={name}
								onChange={(e) => setName(e.target.value)}
								className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
								placeholder="Masalan: Muhammadjon"
							/>
						</div>
					</div>

					<div className="space-y-2">
						<label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">
							Email manzili
						</label>
						<div className="relative">
							<Mail
								className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
								size={18}
							/>
							<input
								required
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
								placeholder="example@mail.com"
							/>
						</div>
					</div>

					<div className="pt-4 flex gap-3">
						<button
							type="button"
							onClick={onClose}
							className="flex-1 px-6 py-3.5 rounded-2xl font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
							Bekor qilish
						</button>
						<button
							disabled={isPending}
							type="submit"
							className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-3.5 rounded-2xl font-bold shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition-all active:scale-95">
							{isPending ? (
								<div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
							) : (
								<>
									<Save size={18} />
									Saqlash
								</>
							)}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};
