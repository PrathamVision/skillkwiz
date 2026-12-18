"use client";
import { CheckCircle } from "lucide-react";

export default function ThankYouModal({
  open,
  title = "Thank You!",
  message,
  onClose,
}: {
  open: boolean;
  title?: string;
  message: string;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white text-gray-800 rounded-xl shadow-2xl w-full max-w-sm p-8 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-3" />
        <h3 className="text-2xl font-bold text-[#00418d] mb-2">{title}</h3>
        <p className="text-gray-600 mb-6">{message}</p>
        <button
          onClick={onClose}
          className="bg-[#335f92] hover:bg-[#2b5080] text-white px-8 py-2 rounded-md font-medium"
        >
          Close
        </button>
      </div>
    </div>
  );
}
