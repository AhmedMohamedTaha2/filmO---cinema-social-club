import { motion } from "framer-motion";

// Twitter-style skeleton loader for timeline feed
export default function SkeletonLoader({ count = 3 }) {
  return (
    <div className="space-y-0">
      {Array.from({ length: count }).map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 }}
          className="bg-zinc-900/40 border-b border-white/5 p-4 animate-pulse"
        >
          {/* Avatar and header row */}
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-zinc-800 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <div className="h-4 bg-zinc-800 rounded w-24" />
                <div className="h-3 bg-zinc-800 rounded w-16" />
              </div>
              <div className="h-3 bg-zinc-800 rounded w-32 mb-2" />
            </div>
          </div>
          
          {/* Movie poster */}
          <div className="ml-[52px] mb-2">
            <div className="h-40 bg-zinc-800 rounded-lg w-32" />
          </div>
          
          {/* Rating and review */}
          <div className="ml-[52px] space-y-2">
            <div className="h-4 bg-zinc-800 rounded w-20" />
            <div className="h-3 bg-zinc-800 rounded w-full" />
            <div className="h-3 bg-zinc-800 rounded w-3/4" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

