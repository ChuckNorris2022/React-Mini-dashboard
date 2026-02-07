import { type User } from "@/entities/user/model/types";

export const useExportUsers = () => {
	const exportToCSV = (data: User[]) => {
		// CSV sarlavhalari
		const headers = ["ID,Ism,Email,Telefon,Kompaniya,Shahar\n"];

		// Ma'lumotlarni CSV formatiga o'tkazish
		const rows = data.map(
			(u) =>
				`${u.id},"${u.name}","${u.email}","${u.phone}","${u.company.name}","${u.address.city}"\n`
		);

		// Fayl yaratish
		const blob = new Blob([...headers, ...rows], {
			type: "text/csv;charset=utf-8;",
		});
		const url = window.URL.createObjectURL(blob);
		const link = document.createElement("a");

		link.setAttribute("href", url);
		link.setAttribute(
			"download",
			`users_report_${new Date().toLocaleDateString()}.csv`
		);
		link.style.visibility = "hidden";

		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};

	return { exportToCSV };
};
