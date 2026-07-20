import { motion } from "framer-motion";

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  color = "from-violet-500 to-fuchsia-500",
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay,
        duration: 0.45,
      }}
      whileHover={{
        y: -4,
        transition: { duration: 0.2 },
      }}
      className="
        relative
        overflow-hidden
        rounded-[24px]
        border
        border-white/10
        bg-[#11141C]
        p-6
        min-h-[175px]
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          inset-0
          opacity-0
          transition
          duration-500
          group-hover:opacity-100
          bg-[radial-gradient(circle_at_top_right,#8B5CF620,transparent_60%)]
        "
      />

      <div className="relative flex h-full flex-col justify-between">
        {/* Top */}

        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-400">
              {title}
            </p>

            <h2 className="mt-3 text-[42px] font-bold leading-none tracking-tight text-white">
              {value}
            </h2>
          </div>

          <div
            className={`
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-xl
              bg-gradient-to-br
              ${color}
              shadow-lg
            `}
          >
            <Icon
              size={22}
              className="text-white"
            />
          </div>
        </div>

        {/* Bottom */}

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
              ↑ {change}
            </span>

            <span className="text-xs text-gray-500">
              vs last month
            </span>
          </div>

          <div className="mt-5 h-[46px]">
            <svg
              width="100%"
              height="46"
              viewBox="0 0 220 46"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id={`grad-${title}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    stopColor="#8B5CF6"
                  />
                  <stop
                    offset="100%"
                    stopColor="#A855F7"
                  />
                </linearGradient>
              </defs>

              <path
                d="
                  M0 34
                  C25 12 45 44 70 24
                  S110 6 135 24
                  S175 42 220 18
                "
                fill="none"
                stroke={`url(#grad-${title})`}
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
}