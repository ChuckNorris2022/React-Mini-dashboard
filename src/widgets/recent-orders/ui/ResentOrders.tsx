import { useUsers } from "@/entities/user/api/userApi";

export const RecentUsers = () => {
	const { data, isLoading, error } = useUsers();

	if (isLoading) return <div>Yuklanmoqda...</div>;
	if (error) return <div>Xatolik yuz berdi!</div>;

	return (
		<div className="space-y-4">
			{data.map((user: any) => (
				<div key={user.id} className="p-4 border rounded-lg bg-white">
					<p className="font-bold">{user.name}</p>
					<p className="text-sm text-slate-500">{user.email}</p>
				</div>
			))}
		</div>
	);
};
