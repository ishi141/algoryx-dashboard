// src/components/dashboard/analytics/CustomTooltip.jsx

export default function CustomTooltip({
  active,
  payload,
  label,
}) {
  if (!active || !payload?.length) return null;

  return (
    <div
      className="
        rounded-2xl
        border
        border-white/10
        bg-[#161A22]/95
        px-4
        py-3
        shadow-2xl
        backdrop-blur-xl
      "
    >
      <p className="mb-3 text-sm font-semibold text-white">
        {label}
      </p>

      {payload.map((entry) => (
        <div
          key={entry.dataKey}
          className="mb-2 flex items-center justify-between gap-8 last:mb-0"
        >
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{
                backgroundColor: entry.color,
              }}
            />

            <span className="text-sm capitalize text-gray-300">
              {entry.dataKey}
            </span>
          </div>

          <span className="font-semibold text-white">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}