"use client";

import { motion } from "framer-motion";

export function TreasureChest({ open, locked = false, className }: { open: boolean; locked?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 400 340" className={className} role="img" aria-label={open ? "An open golden treasure chest, light pouring out" : locked ? "A treasure chest bound in glowing chains" : "A closed golden treasure chest"}>
      <defs>
        <linearGradient id="chest-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a3a2a" />
          <stop offset="1" stopColor="#4a1a14" />
        </linearGradient>
        <linearGradient id="chest-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1c2" />
          <stop offset="0.5" stopColor="#dcba66" />
          <stop offset="1" stopColor="#8a6a24" />
        </linearGradient>
        <radialGradient id="chest-light" cx="0.5" cy="1" r="0.9">
          <stop offset="0" stopColor="#fff6d5" stopOpacity="1" />
          <stop offset="0.5" stopColor="#ffd98a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* light beams */}
      <motion.g initial={false} animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.6 }} transition={{ duration: 1.2, delay: open ? 0.5 : 0 }} style={{ transformOrigin: "200px 170px" }}>
        <path d="M110 170 L20 -40 L380 -40 L290 170Z" fill="url(#chest-light)" />
        {[-60, -30, 0, 30, 60].map((a) => (
          <path key={a} d="M200 170 L190 -60 L210 -60Z" fill="#fff6d5" opacity="0.35" transform={`rotate(${a} 200 170)`} />
        ))}
      </motion.g>
      {/* shadow */}
      <ellipse cx="200" cy="318" rx="160" ry="16" fill="#000" opacity="0.35" />
      {/* base */}
      <g>
        <rect x="60" y="170" width="280" height="140" rx="10" fill="url(#chest-wood)" stroke="#2b1d12" strokeWidth="4" />
        {[200, 240, 280].map((y) => (
          <path key={y} d={`M64 ${y} h272`} stroke="#2b1d12" strokeWidth="2" opacity="0.4" />
        ))}
        <rect x="60" y="170" width="280" height="18" fill="url(#chest-gold)" stroke="#2b1d12" strokeWidth="2" />
        <rect x="90" y="170" width="22" height="140" fill="url(#chest-gold)" stroke="#2b1d12" strokeWidth="2" />
        <rect x="288" y="170" width="22" height="140" fill="url(#chest-gold)" stroke="#2b1d12" strokeWidth="2" />
        {/* lock plate */}
        <path d="M176 176 h48 v44 c0 12 -24 22 -24 22 s-24 -10 -24 -22z" fill="url(#chest-gold)" stroke="#2b1d12" strokeWidth="2.5" />
        <circle cx="200" cy="200" r="6" fill="#2b1d12" />
        <path d="M197 204 h6 l2 14 h-10z" fill="#2b1d12" />
        {/* rivets */}
        {[100, 300].map((x) => [200, 240, 280].map((y) => <circle key={`${x}-${y}`} cx={x + 1} cy={y} r="3" fill="#fff1c2" stroke="#2b1d12" />))}
      </g>
      {/* lid */}
      <motion.g
        initial={false}
        animate={open ? { rotate: -32, y: -40, x: -10 } : { rotate: 0, y: 0, x: 0 }}
        transition={{ type: "spring", stiffness: 60, damping: 11, delay: open ? 0.2 : 0 }}
        style={{ transformOrigin: "60px 170px" }}
      >
        <path d="M56 172 V120 C56 60 344 60 344 120 V172Z" fill="url(#chest-wood)" stroke="#2b1d12" strokeWidth="4" />
        <path d="M56 160 h288 v14 h-288z" fill="url(#chest-gold)" stroke="#2b1d12" strokeWidth="2" />
        <path d="M90 172 V96 C94 86 108 80 112 80 V172Z" fill="url(#chest-gold)" stroke="#2b1d12" strokeWidth="2" />
        <path d="M288 172 V80 C296 82 308 88 310 96 V172Z" fill="url(#chest-gold)" stroke="#2b1d12" strokeWidth="2" />
        <path d="M150 84 C170 74 230 74 250 84" fill="none" stroke="#dcba66" strokeWidth="3" />
        {/* holly on the lid */}
        <g transform="translate(200 106)">
          <path d="M0 0 c-18 -8 -30 4 -28 14 c10 2 22 -4 28 -14z M0 0 c18 -8 30 4 28 14 c-10 2 -22 -4 -28 -14z" fill="#336b4a" stroke="#12261b" strokeWidth="1.5" />
          <circle cx="-4" cy="4" r="5" fill="#a8505b" />
          <circle cx="5" cy="5" r="5" fill="#a8505b" />
        </g>
      </motion.g>
      {/* chains when locked */}
      {locked && (
        <g>
          <path d="M40 120 L360 300" stroke="#9fb2c2" strokeWidth="10" strokeDasharray="18 6" strokeLinecap="round" />
          <path d="M360 120 L40 300" stroke="#9fb2c2" strokeWidth="10" strokeDasharray="18 6" strokeLinecap="round" />
          <g transform="translate(200 210)">
            <circle r="30" fill="#5e9e96" opacity="0.3" className="pulse-glow" />
            <rect x="-22" y="-10" width="44" height="36" rx="6" fill="#c9a24a" stroke="#2b1d12" strokeWidth="3" />
            <path d="M-14 -10 v-12 a14 14 0 0 1 28 0 v12" fill="none" stroke="#c9a24a" strokeWidth="6" />
            <path d="M-2 4 h4 v10 h-4z" fill="#2b1d12" />
          </g>
        </g>
      )}
    </svg>
  );
}
