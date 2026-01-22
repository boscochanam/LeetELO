"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { RankInfoPopover } from "./RankInfoPopover";

interface RankHeaderProps {
    rank: string;
    rating: number;
    totalXP: number;
    globalRank?: number | null;
}

const RANK_MAP: Record<string, number> = {
    "Unranked": 0,
    "Iron 1": 3, "Iron 2": 4, "Iron 3": 5,
    "Bronze 1": 6, "Bronze 2": 7, "Bronze 3": 8,
    "Silver 1": 9, "Silver 2": 10, "Silver 3": 11,
    "Gold 1": 12, "Gold 2": 13, "Gold 3": 14,
    "Platinum 1": 15, "Platinum 2": 16, "Platinum 3": 17,
    "Diamond 1": 18, "Diamond 2": 19, "Diamond 3": 20,
    "Ascendant 1": 21, "Ascendant 2": 22, "Ascendant 3": 23,
    "Immortal 1": 24, "Immortal 2": 25, "Immortal 3": 26,
    "Radiant": 27,
};

const ALL_RANKS = [
    "Iron 1", "Iron 2", "Iron 3",
    "Bronze 1", "Bronze 2", "Bronze 3",
    "Silver 1", "Silver 2", "Silver 3",
    "Gold 1", "Gold 2", "Gold 3",
    "Platinum 1", "Platinum 2", "Platinum 3",
    "Diamond 1", "Diamond 2", "Diamond 3",
    "Ascendant 1", "Ascendant 2", "Ascendant 3",
    "Immortal 1", "Immortal 2", "Immortal 3",
    "Radiant"
];

export function RankHeader({ rank, rating, totalXP, globalRank }: RankHeaderProps) {
    const tierId = RANK_MAP[rank] ?? 3;
    const iconPath = `/ranks/tier_${tierId}.png`;

    // Calculate progress to next rank
    const clampedRating = Math.min(100, Math.max(0, rating % 100));
    const currentIndex = ALL_RANKS.indexOf(rank);
    const nextRank = currentIndex < ALL_RANKS.length - 1 ? ALL_RANKS[currentIndex + 1] : "Radiant";

    // XP level calculation
    const level = Math.floor(totalXP / 1000) + 1;
    const xpProgress = (totalXP % 1000) / 1000;

    return (
        <div className="flex flex-col items-center py-16 relative">
            {/* Subtle background glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            </div>

            {/* Rank Icon */}
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="relative z-10 mb-6"
            >
                <Image
                    src={iconPath}
                    alt={rank}
                    width={140}
                    height={140}
                    className="drop-shadow-[0_0_30px_rgba(255,70,85,0.2)]"
                    priority
                />
            </motion.div>

            {/* Rank Name */}
            <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-center z-10"
            >
                <h1 className="text-4xl md:text-5xl font-black tracking-tight uppercase text-foreground mb-1 flex items-center justify-center gap-2">
                    {rank}
                    <RankInfoPopover />
                </h1>
                <div className="flex flex-col items-center gap-3">
                    <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
                        Level {level}
                    </p>

                    {globalRank && globalRank <= 9999 && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-sm"
                        >
                            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                Global
                            </span>
                            <span className="text-sm font-black text-primary tabular-nums">
                                #{globalRank.toLocaleString()}
                            </span>
                        </motion.div>
                    )}
                </div>
            </motion.div>

            {/* Rank Rating Progress */}
            <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="w-full max-w-sm mt-8 z-10"
            >
                <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        {rank}
                    </span>
                    <span className="text-xs font-bold text-foreground">
                        {Math.round(clampedRating)}
                        <span className="text-muted-foreground font-normal"> / 100 RR</span>
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        {nextRank}
                    </span>
                </div>

                <div className="h-1.5 w-full bg-card rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${clampedRating}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-primary to-primary/80"
                    />
                </div>
            </motion.div>

            {/* XP Progress (subtle) */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="w-full max-w-sm mt-4 z-10"
            >
                <div className="flex justify-between items-center mb-1">
                    <span className="text-[9px] uppercase tracking-wider text-muted-foreground/60">
                        Level {level} Progress
                    </span>
                    <span className="text-[9px] text-muted-foreground/60">
                        {totalXP.toLocaleString()} XP
                    </span>
                </div>
                <div className="h-0.5 w-full bg-card/50 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${xpProgress * 100}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-foreground/30"
                    />
                </div>
            </motion.div>
        </div>
    );
}
