import { motion } from "framer-motion";

export default function ShimmerButton({
  children,
  className = "",
  ...props
}) {
  return (
    <motion.button
      whileHover={{
        scale: 1.03,
      }}
      whileTap={{
        scale: 0.98,
      }}
      className={`
        group
        relative
        overflow-hidden
        rounded-xl
        bg-gradient-to-r
        from-violet-600
        to-fuchsia-500
        px-6
        py-3
        font-semibold
        shadow-[0_18px_45px_rgba(139,92,246,.35)]
        ${className}
      `}
      {...props}
    >
      <span
        className="
        absolute
        inset-y-0
        -left-20
        w-16
        -skew-x-12
        bg-white/30
        transition-all
        duration-700
        group-hover:left-[120%]
        "
      />

      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}