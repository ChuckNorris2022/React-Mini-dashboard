import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Plus, X, UserPlus, Mail, Search, Trash2, Edit3 } from "lucide-react";
import { toast } from "sonner";

type UserSearch = {
	search?: string;
};

export const Route = createFileRoute("/")({
	validateSearch: (search: Record<string, unknown>): UserSearch => ({
		search: search.search as string,
	}),
	component: DashboardPage,
});

function DashboardPage() {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [selectedUser, setSelectedUser] = useState<any>(null); // Tahrirlash uchun
	const { search } = Route.useSearch();
	const queryClient = useQueryClient();

	// 1. Ma'lumotlarni olish
	const { data: users, isLoading } = useQuery({
		queryKey: ["users"],
		queryFn: async () => {
			const { data } = await axios.get(
				"https://jsonplaceholder.typicode.com/users"
			);
			return data;
		},
	});

	// 2. Qo'shish mutatsiyasi
	const addUserMutation = useMutation({
		mutationFn: async (newUser: { name: string; email: string }) => {
			const { data } = await axios.post(
				"https://jsonplaceholder.typicode.com/users",
				newUser
			);
			return data;
		},
		onSuccess: (data) => {
			queryClient.setQueryData(["users"], (oldData: any) => [data, ...oldData]);
			setIsModalOpen(false);
			toast.success("Foydalanuvchi qo'shildi");
		},
	});

	// 3. Tahrirlash mutatsiyasi
	const updateUserMutation = useMutation({
		mutationFn: async (updatedUser: {
			id: number;
			name: string;
			email: string;
		}) => {
			const { data } = await axios.put(
				`https://jsonplaceholder.typicode.com/users/${updatedUser.id}`,
				updatedUser
			);
			return data;
		},
		onSuccess: (data) => {
			queryClient.setQueryData(["users"], (oldData: any) =>
				oldData.map((user: any) => (user.id === data.id ? data : user))
			);
			setIsModalOpen(false);
			setSelectedUser(null);
			toast.success("Ma'lumotlar yangilandi!");
		},
	});

	// 4. O'chirish mutatsiyasi
	const deleteUserMutation = useMutation({
		mutationFn: async (userId: number) => {
			await axios.delete(
				`https://jsonplaceholder.typicode.com/users/${userId}`
			);
			return userId;
		},
		onSuccess: (userId) => {
			queryClient.setQueryData(["users"], (oldData: any) =>
				oldData.filter((user: any) => user.id !== userId)
			);
			toast.error("Foydalanuvchi o'chirildi");
		},
	});

	// 5. Saralash va Filtr
	const processedUsers = (() => {
		if (!users || !Array.isArray(users)) return [];
		const sorted = [...users].sort((a: any, b: any) =>
			(a.name || "").localeCompare(b.name || "")
		);
		if (!search) return sorted;
		return sorted.filter((user: any) =>
			user.name?.toLowerCase().startsWith(search.toLowerCase())
		);
	})();

	return (
		<div className="p-8 space-y-6 min-h-screen bg-slate-50/50">
			<div className="flex justify-between items-center">
				<div>
					<h1 className="text-2xl font-bold text-slate-900">
						Foydalanuvchilar
					</h1>
					<p className="text-sm text-slate-500 font-medium">
						Jami: {processedUsers.length} ta
					</p>
				</div>
				<button
					onClick={() => {
						setSelectedUser(null);
						setIsModalOpen(true);
					}}
					className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg font-semibold active:scale-95">
					<Plus size={20} /> Yangi qo'shish
				</button>
			</div>

			<div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
				<table className="w-full text-sm text-left">
					<thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[11px] font-bold">
						<tr>
							<th className="p-4">Foydalanuvchi ismi</th>
							<th className="p-4">Email manzili</th>
							<th className="p-4 text-right">Amallar</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-slate-100">
						{isLoading
							? [...Array(5)].map((_, i) => (
									<tr key={i}>
										<td
											colSpan={3}
											className="p-6 bg-slate-50 animate-pulse text-center text-slate-400">
											Yuklanmoqda...
										</td>
									</tr>
								))
							: processedUsers.map((user: any) => (
									<tr
										key={user.id}
										className="group hover:bg-blue-50/30 transition-colors">
										<td className="p-4 font-semibold text-slate-900">
											{user.name}
										</td>
										<td className="p-4 text-slate-600">{user.email}</td>
										<td className="p-4 text-right flex justify-end gap-2">
											<button
												onClick={() => {
													setSelectedUser(user);
													setIsModalOpen(true);
												}}
												className="p-2 text-slate-400 hover:text-blue-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-slate-200">
												<Edit3 size={18} />
											</button>
											<button
												onClick={() =>
													window.confirm(`${user.name}ni o'chirish?`) &&
													deleteUserMutation.mutate(user.id)
												}
												className="p-2 text-slate-400 hover:text-red-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-slate-200">
												<Trash2 size={18} />
											</button>
										</td>
									</tr>
								))}
					</tbody>
				</table>
				{!isLoading && processedUsers.length === 0 && (
					<div className="py-20 text-center text-slate-400">
						Natija topilmadi
					</div>
				)}
			</div>

			{isModalOpen && (
				<div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm bg-slate-900/40">
					<div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 animate-in zoom-in-95 duration-200">
						<div className="flex justify-between mb-6">
							<h2 className="text-2xl font-bold">
								{selectedUser ? "Tahrirlash" : "Yangi foydalanuvchi"}
							</h2>
							<button
								onClick={() => setIsModalOpen(false)}
								className="text-slate-400">
								<X size={24} />
							</button>
						</div>
						<form
							className="space-y-5"
							onSubmit={(e) => {
								e.preventDefault();
								const formData = new FormData(e.currentTarget);
								const name = formData.get("userName") as string;
								const email = formData.get("userEmail") as string;
								if (selectedUser)
									updateUserMutation.mutate({
										id: selectedUser.id,
										name,
										email,
									});
								else addUserMutation.mutate({ name, email });
							}}>
							<div className="space-y-2">
								<label className="text-sm font-semibold">To'liq ism</label>
								<input
									name="userName"
									defaultValue={selectedUser?.name || ""}
									required
									className="w-full px-4 py-3 bg-slate-50 border rounded-2xl outline-none focus:border-blue-500 transition-all"
								/>
							</div>
							<div className="space-y-2">
								<label className="text-sm font-semibold">Email manzili</label>
								<input
									name="userEmail"
									type="email"
									defaultValue={selectedUser?.email || ""}
									required
									className="w-full px-4 py-3 bg-slate-50 border rounded-2xl outline-none focus:border-blue-500 transition-all"
								/>
							</div>
							<button
								disabled={
									addUserMutation.isPending || updateUserMutation.isPending
								}
								className="w-full py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all disabled:opacity-50">
								{addUserMutation.isPending || updateUserMutation.isPending
									? "Saqlanmoqda..."
									: "Saqlash"}
							</button>
						</form>
					</div>
				</div>
			)}
		</div>
	);
}
