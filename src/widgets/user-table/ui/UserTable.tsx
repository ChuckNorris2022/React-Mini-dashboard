import { type User } from "../../../entities/user/model/types";
import { UserRow } from "../../../entities/user/ui/UserRow";
import {
	Edit3,
	Trash2,
	SearchX,
	ChevronUp,
	ChevronDown,
	ArrowUpDown,
} from "lucide-react";

type SortConfig = {
	key: "name" | "email";
	direction: "asc" | "desc";
} | null;

interface UserTableProps {
	users: User[];
	isLoading: boolean;
	onEdit: (user: User) => void;
	onDelete: (id: number, name: string) => void;
	onSort: (key: "name" | "email") => void;
	sortConfig: SortConfig;
	onRowClick: (user: User) => void;
	// --- DashboardPage'dan kelayotgan yangi proplar ---
	selectedIds: number[];
	onSelectRow: (id: number) => void;
	onSelectAll: () => void;
}

// 1. SKELETON ROW (Checkbox ustuni bilan)
const UserSkeleton = () => (
	<tr className="animate-pulse border-b border-slate-50 dark:border-slate-800/50">
		<td className="p-4 w-12 text-center">
			<div className="w-4 h-4 bg-slate-200 dark:bg-slate-800 rounded mx-auto" />
		</td>
		<td className="p-4">
			<div className="flex items-center gap-3">
				<div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-800" />
				<div className="space-y-2">
					<div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded-md" />
					<div className="h-3 w-20 bg-slate-100 dark:bg-slate-800/50 rounded-md" />
				</div>
			</div>
		</td>
		<td className="p-4 max-sm:hidden">
			<div className="space-y-2">
				<div className="h-4 w-40 bg-slate-200 dark:bg-slate-800 rounded-md" />
				<div className="h-3 w-16 bg-slate-100 dark:bg-slate-800/50 rounded-md" />
			</div>
		</td>
		<td className="p-4">
			<div className="flex justify-end gap-2">
				<div className="w-9 h-9 bg-slate-100 dark:bg-slate-800 rounded-xl" />
				<div className="w-9 h-9 bg-slate-100 dark:bg-slate-800 rounded-xl" />
			</div>
		</td>
	</tr>
);

export const UserTable = ({
	users,
	isLoading,
	onEdit,
	onDelete,
	sortConfig,
	onSort,
	onRowClick,
	selectedIds,
	onSelectRow,
	onSelectAll,
}: UserTableProps) => {
	const isAllSelected = users.length > 0 && selectedIds.length === users.length;

	return (
		<div className="w-full overflow-hidden">
			<table className="w-full text-sm text-left border-collapse">
				<thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 uppercase text-[11px] font-bold border-b border-slate-100 dark:border-slate-800">
					<tr>
						{/* Checkbox Ustuni */}
						<th className="p-4 w-12 text-center">
							<input
								type="checkbox"
								checked={isAllSelected}
								onChange={onSelectAll}
								className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
							/>
						</th>

						<th
							className="p-6 cursor-pointer hover:text-blue-600 transition-colors group"
							onClick={() => onSort("name")}>
							<div className="flex items-center gap-2">
								Foydalanuvchi
								<span className="text-slate-300 dark:text-slate-600 group-hover:text-blue-500 transition-colors">
									{sortConfig?.key === "name" ? (
										sortConfig.direction === "asc" ? (
											<ChevronUp size={14} />
										) : (
											<ChevronDown size={14} />
										)
									) : (
										<ArrowUpDown size={14} />
									)}
								</span>
							</div>
						</th>

						<th
							className="p-6 max-sm:hidden cursor-pointer hover:text-blue-600 transition-colors group"
							onClick={() => onSort("email")}>
							<div className="flex items-center gap-2">
								Email
								<span className="text-slate-300 dark:text-slate-600 group-hover:text-blue-500 transition-colors">
									{sortConfig?.key === "email" ? (
										sortConfig.direction === "asc" ? (
											<ChevronUp size={14} />
										) : (
											<ChevronDown size={14} />
										)
									) : (
										<ArrowUpDown size={14} />
									)}
								</span>
							</div>
						</th>

						<th className="p-6 text-right pr-10">Amallar</th>
					</tr>
				</thead>

				<tbody className="divide-y divide-slate-50 dark:divide-slate-800">
					{isLoading ? (
						Array.from({ length: 5 }).map((_, i) => <UserSkeleton key={i} />)
					) : users.length === 0 ? (
						<tr>
							<td colSpan={4} className="p-24 text-center">
								<div className="flex flex-col items-center justify-center space-y-4">
									<div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-full text-slate-300 dark:text-slate-600 animate-bounce">
										<SearchX size={48} />
									</div>
									<div className="space-y-1">
										<p className="text-slate-900 dark:text-white font-bold text-xl">
											Hech narsa topilmadi
										</p>
										<p className="text-slate-500 dark:text-slate-400 text-sm max-w-[250px] mx-auto">
											Qidiruv so'zini tekshirib ko'ring yoki yangi foydalanuvchi
											qo'shing.
										</p>
									</div>
								</div>
							</td>
						</tr>
					) : (
						users.map((user) => (
							<UserRow
								key={user.id}
								user={user}
								isSelected={selectedIds.includes(user.id)}
								onSelect={() => onSelectRow(user.id)}
								onClick={() => onRowClick(user)}
								actions={
									<div className="flex justify-end gap-1 px-4">
										<button
											onClick={(e) => {
												e.stopPropagation();
												onEdit(user);
											}}
											className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-all active:scale-90 cursor-pointer">
											<Edit3 size={18} />
										</button>
										<button
											onClick={(e) => {
												e.stopPropagation();
												onDelete(user.id, user.name);
											}}
											className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all active:scale-90 cursor-pointer">
											<Trash2 size={18} />
										</button>
									</div>
								}
							/>
						))
					)}
				</tbody>
			</table>
		</div>
	);
};
