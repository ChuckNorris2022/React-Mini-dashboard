import { type ReactNode, useEffect } from "react";
import { X } from "lucide-react";

interface ModalProps {
	title: string;
	children: ReactNode;
	onClose: () => void;
}

export const Modal = ({ title, children, onClose }: ModalProps) => {
	useEffect(() => {
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = "auto";
		};
	}, []);

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
			{/* Backdrop - biroz tiniqroq qildik */}
			<div
				className="absolute inset-0 bg-slate-200/50 backdrop-blur-sm transition-opacity"
				onClick={onClose}
			/>

			{/* Modal Card - OCH RANGDA */}
			<div className="relative w-full max-w-md transform overflow-hidden rounded-[32px] bg-white border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all">
				{/* Yuqori qism - Header */}
				<div className="flex items-center justify-between px-8 pt-8 pb-4">
					<h3 className="text-xl font-bold text-slate-800">{title}</h3>
					<button
						onClick={onClose}
						className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-xl transition-all">
						<X size={20} />
					</button>
				</div>

				{/* Content Area */}
				<div className="px-8 pb-8">{children}</div>
			</div>
		</div>
	);
};
