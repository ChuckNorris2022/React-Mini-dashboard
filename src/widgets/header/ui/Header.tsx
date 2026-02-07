import React from "react";
import { useNavigate, useSearch, useLocation } from "@tanstack/react-router";
import {
	Search,
	Bell,
	User,
	ChevronRight,
	ChevronRightCircle,
	ArrowBigRight,
	ChevronFirst,
	ChevronRightSquare,
} from "lucide-react";
import { Button } from "../../../shared/components/ui/button";

export const Header = () => {
	const navigate = useNavigate();
	const location = useLocation();

	// URL parametrlarini Dashboard ('/') yo'nalishidan olamiz
	// Agarda hozir dashboardda bo'lmasak, bo'sh obyekt qaytaradi
	// Header.tsx ichida
	const searchParams = useSearch({
		// '/' o'rniga qat'iy ID bering yoki router gen bo'yicha ishlashini kuting
		strict: false,
	}) as any;

	// Yoki agarda DashboardPage ichida bo'lsangiz:
	// const { search } = Route.useSearch();

	const pathName = location.pathname === "/" ? "Dashboard" : "Sozlamalar";

	const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;

		// URL-ni yangilaymiz
		navigate({
			to: "/",
			search: (old: any) => {
				if (!value) {
					// Agarda input bo'sh bo'lsa, 'search' parametrini URLdan olib tashlaymiz
					const { search, ...rest } = old;
					return rest;
				}
				return { ...old, search: value };
			},
			replace: true, // Har bir harf yozilganda tarixda (history) yangi qator ochilmasligi uchun
		});
	};

	return (
		<header className="h-16 border-b border-slate-200 backdrop-blur-xl  bg-teal-400/30 sticky top-0 z-30 px-6 flex items-center justify-between transition-all">
			{/* 1. Chap tomon: Breadcrumbs */}
			<div className="flex items-center gap-2 text-sm">
				<div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 text-slate-500">
					<User size={18} />
				</div>
				<ChevronRightCircle size={16} className="text-slate-400" />
				<span className="text-slate-400">Pages</span>
				<ChevronRightCircle size={16} className="text-slate-400" />
				<span className="font-semibold text-slate-900">{pathName}</span>
			</div>

			{/* 2. Markaz: Qidiruv maydoni */}
			<div className="hidden md:flex items-center relative w-96">
				<Search className="absolute left-3 text-slate-400" size={18} />
				<input
					type="text"
					value={searchParams.search || ""} // URLdagi qiymatni ko'rsatib turadi
					onChange={handleSearch}
					placeholder="Ism yoki email bo'yicha qidirish..."
					className="w-full pl-10 pr-4 py-2 bg-white border border-transparent focus:border-blue-500 focus:bg-white rounded-2xl outline-none text-sm transition-all"
				/>
				{searchParams.search && (
					<kbd className="absolute right-3 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 border rounded bg-white">
						ESC
					</kbd>
				)}
			</div>

			{/* 3. O'ng tomon: Bildirishnoma va Profil */}
			<div className="flex items-center gap-3">
				<Button variant="ghost" size="icon" className="rounded-full relative">
					<Bell size={20} className="text-slate-600" />
					<span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
				</Button>

				<div className="h-8 w-1px bg-slate-200 mx-2"></div>

				<div className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-full hover:bg-slate-100 cursor-pointer transition-colors group">
					<div className="flex flex-col items-end hidden sm:flex">
						<span className="text-sm font-semibold text-slate-900 leading-none">
							Muhammadjon O
						</span>
						<span className="text-[11px] text-green-500 font-medium">
							Administrator
						</span>
					</div>
					<div className="w-9 h-9 rounded-full bg-linear-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-200">
						AA
					</div>
				</div>
			</div>
		</header>
	);
};
