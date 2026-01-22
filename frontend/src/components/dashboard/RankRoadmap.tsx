"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface RankRoadmapProps {
    currentRank: string;
}

const RANK_TIERS = [
    { tier: "Iron", ranks: ["Iron 1", "Iron 2", "Iron 3"], iconId: 4, baseId: 3 },
    { tier: "Bronze", ranks: ["Bronze 1", "Bronze 2", "Bronze 3"], iconId: 7, baseId: 6 },
    { tier: "Silver", ranks: ["Silver 1", "Silver 2", "Silver 3"], iconId: 10, baseId: 9 },
    { tier: "Gold", ranks: ["Gold 1", "Gold 2", "Gold 3"], iconId: 13, baseId: 12 },
    { tier: "Platinum", ranks: ["Platinum 1", "Platinum 2", "Platinum 3"], iconId: 16, baseId: 15 },
    { tier: "Diamond", ranks: ["Diamond 1", "Diamond 2", "Diamond 3"], iconId: 19, baseId: 18 },
    { tier: "Ascendant", ranks: ["Ascendant 1", "Ascendant 2", "Ascendant 3"], iconId: 22, baseId: 21 },
    { tier: "Immortal", ranks: ["Immortal 1", "Immortal 2", "Immortal 3"], iconId: 25, baseId: 24 },
    { tier: "Radiant", ranks: ["Radiant"], iconId: 27, baseId: 27 },
];

function getRankTier(rankName: string): string {
    return rankName.split(" ")[0];
}

function getRankId(rankName: string): number {
    for (const tier of RANK_TIERS) {
        const index = tier.ranks.indexOf(rankName);
        if (index !== -1) {
            return tier.baseId + index;
        }
    }
    return 3;
}

export function RankRoadmap({ currentRank }: RankRoadmapProps) {
    const currentTier = getRankTier(currentRank);
    const currentTierIndex = RANK_TIERS.findIndex(t => t.tier === currentTier);

    // Show previous, current, and next tier
    const visibleTiers = RANK_TIERS.filter((_, index) => {
        return index >= currentTierIndex - 1 && index <= currentTierIndex + 1;
    });

    return (
        <div className="card-surface p-5">
            <h3 className="section-title mb-6">Rank Progression</h3>

            {/* Horizontal tier display */}
            <div className="flex items-center justify-center gap-2 md:gap-4 overflow-x-auto pb-2">
                {visibleTiers.map((tier, tierIdx) => {
                    const isCurrent = tier.tier === currentTier;
                    const isPast = RANK_TIERS.indexOf(tier) < currentTierIndex;

                    return (
                        <motion.div
                            key={tier.tier}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: tierIdx * 0.1 }}
                            className={`flex flex-col items-center ${isCurrent ? 'scale-110' : isPast ? 'opacity-40' : 'opacity-60'
                                }`}
                        >
                            {/* Tier icon (use middle rank icon for tier) */}
                            <div className={`relative w-12 h-12 md:w-16 md:h-16 mb-2 ${isCurrent ? 'drop-shadow-[0_0_12px_rgba(255,70,85,0.4)]' : ''
                                }`}>
                                <Image
                                    src={`/ranks/tier_${tier.iconId}.png`}
                                    alt={tier.tier}
                                    fill
                                    className={`object-contain ${isPast ? 'grayscale' : ''}`}
                                />
                            </div>

                            {/* Tier name */}
                            <span className={`text-[10px] md:text-xs font-bold uppercase tracking-wider ${isCurrent ? 'text-foreground' : 'text-muted-foreground'
                                }`}>
                                {tier.tier}
                            </span>

                            {/* Current indicator */}
                            {isCurrent && (
                                <motion.div
                                    layoutId="current-tier"
                                    className="mt-2 h-0.5 w-8 bg-primary"
                                />
                            )}
                        </motion.div>
                    );
                })}
            </div>

            {/* Progress indicator */}
            <div className="mt-6 flex items-center justify-center gap-1">
                {RANK_TIERS.map((tier, idx) => {
                    const isCurrent = tier.tier === currentTier;
                    const isPast = idx < currentTierIndex;

                    return (
                        <div
                            key={tier.tier}
                            className={`h-1 w-6 md:w-8 transition-colors ${isPast ? 'bg-secondary' : isCurrent ? 'bg-primary' : 'bg-card'
                                }`}
                        />
                    );
                })}
            </div>

            <p className="text-center text-[10px] text-muted-foreground mt-3 uppercase tracking-wider">
                {currentTierIndex + 1} of {RANK_TIERS.length} tiers
            </p>
        </div>
    );
}
