import { motion } from "framer-motion";

export function ProfilePhoto() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: "easeOut" }}
      className="relative w-[min(78vw,390px)] aspect-square p-2 border border-signal-2/40 bg-surface shadow-[0_28px_80px_-36px_rgba(0,0,0,0.8)]"
      role="img"
      aria-label="Hariraj Kuragayala at a mountain viewpoint"
    >
      <div className="absolute inset-3 border border-white/20 pointer-events-none z-10" />
      <img
        src="/assets/profile/profile-photo-mountain.webp"
        alt="Hariraj Kuragayala at a mountain viewpoint"
        width={512}
        height={512}
        loading="eager"
        decoding="async"
        className="w-full h-full object-cover"
      />
      <div className="absolute -bottom-7 right-0 font-mono text-[10px] uppercase tracking-[0.2em] text-text-faint">
        H. Kuragayala / 2026
      </div>
    </motion.div>
  );
}
