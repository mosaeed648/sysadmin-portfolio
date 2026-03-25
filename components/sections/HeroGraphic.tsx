"use client";

import { motion } from "framer-motion";

export function HeroGraphic() {
  return (
    <motion.svg
      viewBox="0 0 420 320"
      className="h-full w-full max-w-md"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: [0, -8, 8, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <linearGradient id="terminalShell" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#0E1623" />
          <stop offset="100%" stopColor="#0A111B" />
        </linearGradient>
        <linearGradient id="topBar" x1="0" x2="1">
          <stop offset="0%" stopColor="#16263C" />
          <stop offset="100%" stopColor="#1B3557" />
        </linearGradient>
        <radialGradient id="bgGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#185FA5" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#185FA5" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="210" cy="286" rx="140" ry="22" fill="#0C447C" opacity="0.16" />
      <circle cx="305" cy="88" r="74" fill="url(#bgGlow)" />

      <rect x="36" y="34" width="348" height="252" rx="18" fill="url(#terminalShell)" stroke="#2A3D57" />
      <rect x="36" y="34" width="348" height="34" rx="18" fill="url(#topBar)" />
      <rect x="36" y="52" width="348" height="16" fill="url(#topBar)" />

      <circle cx="58" cy="51" r="4" fill="#F87171" />
      <circle cx="74" cy="51" r="4" fill="#FBBF24" />
      <circle cx="90" cy="51" r="4" fill="#34D399" />
      <text x="202" y="55" textAnchor="middle" fill="#B8D8FB" fontSize="10" fontFamily="monospace">
        secure-shell@infra
      </text>

      <text x="54" y="94" fill="#8FD6FF" fontSize="11" fontFamily="monospace">
        $ backup-status --veeam --last 24h
      </text>
      <text x="54" y="116" fill="#7DD3FC" fontSize="10" fontFamily="monospace">
        [OK] AD-DC01 ............... healthy
      </text>
      <text x="54" y="134" fill="#7DD3FC" fontSize="10" fontFamily="monospace">
        [OK] AX-ERP02 .............. healthy
      </text>
      <text x="54" y="152" fill="#86EFAC" fontSize="10" fontFamily="monospace">
        [PASS] RPO/RTO compliance validated
      </text>

      <text x="54" y="184" fill="#8FD6FF" fontSize="11" fontFamily="monospace">
        $ threat-monitor --sophos --live
      </text>
      <text x="54" y="206" fill="#C4B5FD" fontSize="10" fontFamily="monospace">
        vpn_tunnels: 12 active
      </text>
      <text x="54" y="224" fill="#C4B5FD" fontSize="10" fontFamily="monospace">
        blocked_attempts: 37
      </text>

      <text x="54" y="252" fill="#8FD6FF" fontSize="11" fontFamily="monospace">
        $ _
      </text>
      <motion.rect
        x="77"
        y="244"
        width="7"
        height="12"
        fill="#8FD6FF"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
      />

      <motion.circle
        cx="338"
        cy="86"
        r="5"
        fill="#34D399"
        animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
      <motion.circle
        cx="338"
        cy="104"
        r="5"
        fill="#60A5FA"
        animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.circle
        cx="338"
        cy="122"
        r="5"
        fill="#A78BFA"
        animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      />
    </motion.svg>
  );
}
