import { useState, useMemo, useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";
import Swal from "sweetalert2";

// Ikonkalar
import {
	Plus,
	Sun,
	Moon,
	Users,
	UserCheck,
	UserPlus,
	Search,
	Download,
	Trash2,
} from "lucide-react";

// FSD Qatlamlari bo'yicha importlar
import { UserTable } from "../widgets/user-table/ui/UserTable";
import { UserModal } from "../features/user-management/ui/UserModal";
import { StatsCard } from "../entities/stats-card/ui/StatsCard";
import { UserDetailsDrawer } from "../features/user-management/ui/UserDetailsDrawer";
import { useExportUsers } from "../entities/user/model/useExportUsers";
import { type User } from "../entities/user/model/types";

// Types
type UserSearch = {
	search?: string;
};

type SortConfig = {
	key: "name" | "email";
	direction: "asc" | "desc";
} | null;

// Tanstack Router Route
export const Route = createFileRoute("/")({
	validateSearch: (search: Record<string, unknown>): UserSearch => ({
		search: (search.search as string) || "",
	}),
	component: DashboardPage,
});

export function DashboardPage() {
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const { search } = Route.useSearch();
	const { exportToCSV } = useExportUsers();

	// --- States ---
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [selectedUser, setSelectedUser] = useState<User | null>(null);
	const [viewingUser, setViewingUser] = useState<User | null>(null);
	const [selectedIds, setSelectedIds] = useState<number[]>([]);
	const [currentPage, setCurrentPage] = useState(1);
	const [sortConfig, setSortConfig] = useState<SortConfig>(null);
	const [isDark, setIsDark] = useState(false);
	const [isMounted, setIsMounted] = useState(false);

	const pageSize = 5;

	// --- Theme Logic ---
	useEffect(() => {
		setIsMounted(true);
		const savedTheme = localStorage.getItem("theme");
		const prefersDark = window.matchMedia(
			"(prefers-color-scheme: dark)"
		).matches;
		if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
			setIsDark(true);
		}
	}, []);

	useEffect(() => {
		if (!isMounted) return;
		const root = window.document.documentElement;
		if (isDark) {
			root.classList.add("dark");
			localStorage.setItem("theme", "dark");
		} else {
			root.classList.remove("dark");
			localStorage.setItem("theme", "light");
		}
	}, [isDark, isMounted]);

	// --- API / React Query ---
	const { data: users, isLoading } = useQuery<User[]>({
		queryKey: ["users"],
		queryFn: async () => {
			const { data } = await axios.get(
				"https://jsonplaceholder.typicode.com/users"
			);
			return data;
		},
	});

	// --- Mutations ---
	const deleteUserMutation = useMutation({
		mutationFn: async (userId: number) => {
			await axios.delete(
				`https://jsonplaceholder.typicode.com/users/${userId}`
			);
			return userId;
		},
		onSuccess: (userId) => {
			queryClient.setQueryData(["users"], (old: User[] | undefined) =>
				old?.filter((u) => u.id !== userId)
			);
			toast.error("Foydalanuvchi o'chirildi");
		},
	});

	const bulkDeleteMutation = useMutation({
		mutationFn: async (ids: number[]) => {
			await Promise.all(
				ids.map((id) =>
					axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
				)
			);
			return ids;
		},
		onSuccess: (ids) => {
			queryClient.setQueryData(["users"], (old: User[] | undefined) =>
				old?.filter((u) => !ids.includes(u.id))
			);
			setSelectedIds([]);
			toast.error(`${ids.length} ta foydalanuvchi o'chirildi`);
		},
	});

	const addUserMutation = useMutation({
		mutationFn: async (newUser: Omit<User, "id">) => {
			const { data } = await axios.post(
				"https://jsonplaceholder.typicode.com/users",
				newUser
			);
			return data;
		},
		onSuccess: (data) => {
			queryClient.setQueryData(["users"], (old: User[] | undefined) =>
				old ? [data, ...old] : [data]
			);
			setIsModalOpen(false);
			toast.success("Foydalanuvchi qo'shildi");
		},
	});

	const updateUserMutation = useMutation({
		mutationFn: async (updatedUser: User) => {
			const { data } = await axios.put(
				`https://jsonplaceholder.typicode.com/users/${updatedUser.id}`,
				updatedUser
			);
			return data;
		},
		onSuccess: (data) => {
			queryClient.setQueryData(["users"], (old: User[] | undefined) =>
				old?.map((u) => (u.id === data.id ? data : u))
			);
			setIsModalOpen(false);
			setSelectedUser(null);
			toast.success("Ma'lumotlar yangilandi");
		},
	});

	// --- Handlers ---
	const handleDelete = (id: number, name: string) => {
		Swal.fire({
			title: "O'chirishni tasdiqlaysizmi?",
			text: `"${name}" o'chiriladi!`,
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: "Ha, o'chirilsin",
			cancelButtonText: "Bekor qilish",
			background: isDark ? "#1e293b" : "#ffffff",
			color: isDark ? "#f8fafc" : "#0f172a",
		}).then((result) => {
			if (result.isConfirmed) deleteUserMutation.mutate(id);
		});
	};

	const handleBulkDelete = () => {
		Swal.fire({
			title: "Guruhli o'chirish",
			text: `${selectedIds.length} ta foydalanuvchini o'chirmoqchimisiz?`,
			icon: "error",
			showCancelButton: true,
			confirmButtonText: "Ha, o'chirilsin",
			cancelButtonText: "Bekor qilish",
		}).then((result) => {
			if (result.isConfirmed) bulkDeleteMutation.mutate(selectedIds);
		});
	};

	const handleSelectRow = (id: number) => {
		setSelectedIds((prev) =>
			prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
		);
	};

	const handleSelectAll = (ids: number[]) => {
		setSelectedIds((prev) => (prev.length === ids.length ? [] : ids));
	};

	const handleSubmit = (formData: any) => {
		if (selectedUser)
			updateUserMutation.mutate({ ...selectedUser, ...formData });
		else addUserMutation.mutate(formData);
	};

	const handleSort = (key: "name" | "email") => {
		let direction: "asc" | "desc" = "asc";
		if (sortConfig?.key === key && sortConfig.direction === "asc") {
			direction = "desc";
		}
		setSortConfig({ key, direction });
	};

	// --- Memoized Logic ---
	const stats = useMemo(
		() => ({
			total: users?.length || 0,
			active: Math.floor((users?.length || 0) * 0.7),
			new: 2,
		}),
		[users]
	);

	const filteredUsers = useMemo(() => {
		if (!users) return [];
		let result = [...users];

		if (search) {
			result = result.filter(
				(u) =>
					u.name.toLowerCase().includes(search.toLowerCase()) ||
					u.email.toLowerCase().includes(search.toLowerCase())
			);
		}

		if (sortConfig) {
			result.sort((a, b) => {
				const valA = (a[sortConfig.key] as string).toLowerCase();
				const valB = (b[sortConfig.key] as string).toLowerCase();
				if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
				if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
				return 0;
			});
		}
		return result;
	}, [users, search, sortConfig]);

	const paginatedUsers = useMemo(() => {
		const start = (currentPage - 1) * pageSize;
		return filteredUsers.slice(start, start + pageSize);
	}, [filteredUsers, currentPage]);

	const totalPages = Math.ceil(filteredUsers.length / pageSize);

	useEffect(() => {
		setCurrentPage(1);
		setSelectedIds([]);
	}, [search]);

	if (!isMounted) return null;

	return (
		<div className="p-4 md:p-8 space-y-6 min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
			{/* 1. TOP BAR */}
			<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
				<div>
					<h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
						Dashboard
					</h1>
					<p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
						Jami: {filteredUsers.length} ta natija{" "}
						{selectedIds.length > 0 && `(${selectedIds.length} tanlangan)`}
					</p>
				</div>

				<div className="flex flex-wrap items-center gap-3">
					<div className="relative group min-w-[280px] md:min-w-[320px]">
						<Search
							size={18}
							className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"
						/>
						<input
							type="text"
							placeholder="Ism yoki email..."
							defaultValue={search || ""}
							onChange={(e) =>
								navigate({
									to: ".",
									from: Route.fullPath,
									search: (old: UserSearch) => ({
										...old,
										search: e.target.value || undefined,
									}),
									replace: true,
								})
							}
							className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/50 transition-all dark:text-white text-sm"
						/>
					</div>

					<button
						onClick={() => setIsDark(!isDark)}
						className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-yellow-400 hover:border-blue-500 transition-colors">
						{isDark ? <Sun size={20} /> : <Moon size={20} />}
					</button>

					{selectedIds.length > 0 && (
						<button
							onClick={handleBulkDelete}
							className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2.5 rounded-xl font-bold shadow-lg shadow-red-500/20 transition-all animate-in zoom-in">
							<Trash2 size={18} /> O'chirish
						</button>
					)}

					<button
						onClick={() => exportToCSV(filteredUsers)}
						className="flex items-center gap-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 px-4 py-2.5 rounded-xl font-bold transition-all text-sm border border-emerald-200 dark:border-emerald-800/50">
						<Download size={18} /> Export
					</button>

					<button
						onClick={() => {
							setSelectedUser(null);
							setIsModalOpen(true);
						}}
						className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-all text-sm">
						<Plus size={18} /> Qo'shish
					</button>
				</div>
			</div>

			{/* 2. STATS SECTION */}
			<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
				<StatsCard
					title="Jami"
					value={stats.total}
					description="Foydalanuvchilar"
					icon={Users}
					trend="up"
					trendValue="12"
					isLoading={isLoading}
				/>
				<StatsCard
					title="Faol"
					value={stats.active}
					description="Oxirgi 24 soat"
					icon={UserCheck}
					trend="up"
					trendValue="5.4"
					isLoading={isLoading}
				/>
				<StatsCard
					title="Yangi"
					value={stats.new}
					description="Bugun"
					icon={UserPlus}
					trend="down"
					trendValue="1.2"
					isLoading={isLoading}
				/>
			</div>

			{/* 3. TABLE SECTION */}
			<div className="bg-white dark:bg-slate-900 rounded-[24px] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
				<UserTable
					users={paginatedUsers}
					isLoading={isLoading}
					sortConfig={sortConfig}
					onSort={handleSort}
					onEdit={(user) => {
						setSelectedUser(user);
						setIsModalOpen(true);
					}}
					onDelete={handleDelete}
					onRowClick={(user) => setViewingUser(user)}
					selectedIds={selectedIds}
					onSelectRow={handleSelectRow}
					onSelectAll={() => handleSelectAll(paginatedUsers.map((u) => u.id))}
				/>

				{!isLoading && filteredUsers.length > 0 && (
					<div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20 flex flex-col sm:flex-row items-center justify-between gap-4">
						<div className="text-xs text-slate-500 font-medium">
							Ko'rsatilyapti{" "}
							<span className="text-slate-900 dark:text-white font-bold">
								{paginatedUsers.length}
							</span>{" "}
							tadan {filteredUsers.length} ta
						</div>
						<div className="flex gap-2">
							<button
								disabled={currentPage === 1}
								onClick={() => setCurrentPage((p) => p - 1)}
								className="px-4 py-2 text-xs font-bold bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-xl disabled:opacity-30">
								Oldingi
							</button>
							<button
								disabled={currentPage === totalPages}
								onClick={() => setCurrentPage((p) => p + 1)}
								className="px-4 py-2 text-xs font-bold text-white bg-blue-600 rounded-xl disabled:opacity-30">
								Keyingi
							</button>
						</div>
					</div>
				)}
			</div>

			<UserModal
				isOpen={isModalOpen}
				onClose={() => {
					setIsModalOpen(false);
					setSelectedUser(null);
				}}
				selectedUser={selectedUser}
				isPending={addUserMutation.isPending || updateUserMutation.isPending}
				onSubmit={handleSubmit}
			/>
			<UserDetailsDrawer
				user={viewingUser}
				isOpen={!!viewingUser}
				onClose={() => setViewingUser(null)}
			/>
		</div>
	);
}
