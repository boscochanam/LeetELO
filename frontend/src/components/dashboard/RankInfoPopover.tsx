"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Info, X } from "lucide-react";
import { useState } from "react";

const RANK_THRESHOLDS = [
    { name: "Radiant", rating: "2600+" },
    { name: "Immortal", rating: "2560 - 2600" },
    { name: "Ascendant", rating: "2460 - 2560" },
    { name: "Diamond", rating: "2300 - 2460" },
    { name: "Platinum", rating: "2120 - 2300" },
    { name: "Gold", rating: "1940 - 2120" },
    { name: "Silver", rating: "1600 - 1940" },
    { name: "Bronze", rating: "1400 - 1600" },
    { name: "Iron", rating: "< 1400" },
];

export function RankInfoPopover() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative inline-block ml-2 align-middle">
            <button
                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
                onClick={() => setIsOpen(!isOpen)}
                className="text-muted-foreground hover:text-primary transition-colors focus:outline-none"
            >
                <Info size={14} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 z-50 w-64 bg-card border border-border shadow-2xl p-4 pointer-events-none"
                    >
                        {/* Diamond accent */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-full -mt-1 w-2 h-2 bg-card border-b border-r border-border rotate-45" />

                        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-3 flex items-center justify-between">
                            Rank Requirements
                            <span className="text-muted-foreground font-normal normal-case tracking-normal">LeetCode Rating</span>
                        </h4>

                        <div className="space-y-1.5">
                            {RANK_THRESHOLDS.map((rank) => (
                                <div key={rank.name} className="flex justify-between items-center text-[10px]">
                                    <span className="font-bold text-foreground tracking-widest uppercase">
                                        {rank.name}
                                    </span>
                                    <span className="text-muted-foreground font-mono">
                                        {rank.rating}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 pt-3 border-t border-border/50">
                            <p className="text-[9px] text-muted-foreground leading-relaxed">
                                Complete LeetCode problems and sync your activity to increase your combat rating and rank up.
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
