import { type User } from "@/entities/user";
import { UserCircle } from "lucide-react";

interface UserFormProps {
	defaultValues?: Partial<User>;
	onSubmit: (data: { name: string; email: string }) => void;
	onCancel: () => void;
	isPending: boolean;
}

export const UserForm = ({
	defaultValues,
	onSubmit,
	onCancel,
	isPending,
}: UserFormProps) => {
	return (
		<form
			className="flex flex-col gap-6 p-6" // bg-amber (sariq) klassini olib tashlang
			onSubmit={(e) => {
				e.preventDefault();
				const formData = new FormData(e.currentTarget);
				onSubmit({
					name: formData.get("userName") as string,
					email: formData.get("userEmail") as string,
				});
			}}>
			{/* Header qismi */}
			<div className="text-center">
				<div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800 text-blue-400 mb-5 gap-3.5">
					<UserCircle size={40} />
				</div>
				<h2 className="text-lg font-bold text-stone-500">Profilni tahrirlash</h2>
			</div>
			{/* Inputlar - Modalning qorong'u foniga mos */}
		
			<div className="space-y-4">
				{/* Ism inputi */}
				<div className="space-y-1.5">
					<label className="text-sm font-semibold text-slate-500 ml-1">
						Foydalanuvchi ismi
					</label>
					<input
						name="userName"
						defaultValue={defaultValues?.name}
						required
						placeholder="Ism kiriting..."
						// dark:bg-... klasslarini olib tashladik, faqat och ranglar qoldi
						className="w-full px-4 py-3 bg-white border border-slate-200 text-slate-800 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-400"
					/>
				</div>

				{/* Email inputi */}
				<div className="space-y-1.5">
					<label className="text-sm font-semibold text-slate-500 ml-1">
						Email manzili
					</label>
					<input
						name="userEmail"
						type="email"
						defaultValue={defaultValues?.email}
						required
						placeholder="example@mail.com"
						className="w-full px-4 py-3 bg-white border border-slate-200 text-slate-800 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-400"
					/>
				</div>
			</div>
			{/* Tugmalar */}
			<div className="flex gap-3 mt-2">
				<button
					type="button"
					onClick={onCancel}
					className="flex-1 py-3 text-slate-400 font-bold hover:text-black transition-all cursor-pointer">
					Bekor qilish
				</button>
				<button
					type="submit"
					disabled={isPending}
					className="flex-1 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-900/20 transition-all cursor-pointer">
					{isPending ? "Saqlanmoqda..." : "Saqlash"}
				</button>
			</div>
		</form>
	);
};
