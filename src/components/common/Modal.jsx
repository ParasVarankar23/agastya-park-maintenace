"use client";

import Button from "./Button";

export default function Modal({
  open,
  title,
  children,
  onClose,
}) {
  if (!open) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/50
      "
    >
      <div
        className="
          w-full
          max-w-lg
          rounded-xl
          bg-white
          p-6
          shadow-xl
        "
      >
        <div className="mb-4 flex items-center justify-between">

          <h2 className="text-xl font-bold">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="text-2xl font-bold text-red-500"
          >
            ×
          </button>

        </div>

        {children}

        <div className="mt-6">
          <Button onClick={onClose}>
            Close
          </Button>
        </div>

      </div>
    </div>
  );
}