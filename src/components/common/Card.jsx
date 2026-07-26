"use client";

export default function Card({
  title,
  value,
  icon,
  color = "bg-blue-600",
}) {
  return (
    <div
      className="
        rounded-xl
        bg-white
        p-6
        shadow-lg
        border
        border-gray-200
      "
    >
      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {value}
          </h2>

        </div>

        <div
          className={`
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-full
            text-2xl
            text-white
            ${color}
          `}
        >
          {icon}
        </div>

      </div>
    </div>
  );
}