const filters = ["7D", "30D", "90D", "1Y"];

function ChartHeader() {
  return (
    <div className="mb-8 flex items-center justify-between">

      <div>

        <p className="text-sm uppercase tracking-[0.25em] text-violet-400">
          Analytics
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          Revenue Overview
        </h2>

      </div>

      <div className="flex rounded-2xl border border-white/10 bg-white/[0.03] p-1">

        {filters.map((filter) => (
          <button
            key={filter}
            className={`rounded-xl px-4 py-2 text-sm transition ${
              filter === "30D"
                ? "bg-violet-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {filter}
          </button>
        ))}

      </div>

    </div>
  );
}

export default ChartHeader;