import React, { useEffect } from "react";
import { X } from "lucide-react";

const Modal = ({ open, onClose, title, children }) => {
  /* ===== CLOSE ON ESC KEY ===== */
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (open) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden"; // prevent background scroll
    }

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "auto";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* ===== OVERLAY ===== */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      {/* ===== MODAL BOX ===== */}
      <div className="relative z-10 bg-white rounded-xl shadow-xl w-full max-w-md mx-4 animate-scaleIn">
        {/* ===== HEADER ===== */}
        <div className="flex justify-between items-center px-5 py-3 ">
          <h3 className="text-sm font-semibold text-gray-800">
            {title}
          </h3>

          <button onClick={onClose}>
            <X
              size={16}
              className="text-gray-500 hover:text-gray-800"
            />
          </button>
        </div>

        {/* ===== BODY ===== */}
        <div className="p-5 max-h-[80vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
