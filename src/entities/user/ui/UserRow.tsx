// src/entities/user/ui/UserRow.tsx
import { type User } from "../model/types";

interface UserRowProps {
	user: User;
	actions: React.ReactNode;
	// --- Dashboard va Table dan kelayotgan yangi proplar ---
	isSelected: boolean;
	onSelect: () => void;
	onClick: () => void;
}

export const UserRow = ({
	user,
	actions,
	isSelected,
	onSelect,
	onClick,
}: UserRowProps) => (
	<tr
		onClick={onClick} // Qator bosilganda Drawer ochiladi
		className={`group transition-all duration-200 border-b border-slate-50 dark:border-slate-800/50 last:border-0 cursor-pointer
      ${
				isSelected
					? "bg-blue-50/50 dark:bg-blue-900/10"
					: "hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
			}`}>
		{/* 0. Checkbox Ustuni */}
		<td className="p-4 w-12" onClick={(e) => e.stopPropagation()}>
			<input
				type="checkbox"
				checked={isSelected}
				onChange={onSelect}
				className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer transition-transform active:scale-90"
			/>
		</td>

		<td className="p-4">
			<div className="flex items-center gap-3">
				{/* 1. Avatar */}
				<div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm border border-blue-200/50 dark:border-blue-800/50 shadow-sm">
					{user.name.charAt(0)}
				</div>

				{/* 2. Ism va Status */}
				<div className="flex flex-col">
					<span className="font-bold text-slate-900 dark:text-white leading-none mb-1.5">
						{user.name}
					</span>
					<span className="text-[10px] uppercase tracking-wider text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-lg w-fit">
						Foydalanuvchi
					</span>
				</div>
			</div>
		</td>

		<td className="p-4 max-sm:hidden">
			<div className="flex flex-col">
				<span className="text-sm text-slate-600 dark:text-slate-400 font-medium">
					{user.email}
				</span>
				<span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
					ID: #{user.id}
				</span>
			</div>
		</td>

		<td className="p-4">
			{/* Actions: Hoverda ko'rinadi */}
			<div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex justify-end">
				{actions}
			</div>
		</td>
	</tr>
);
