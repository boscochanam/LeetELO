"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Star, Zap, GitCommit } from "lucide-react";

interface Activity {
    id: string;
    type: string;
    title: string;
    xp: number;
    timestamp: string;
}

const iconMap: Record<string, any> = {
    leetcode_hard: Trophy,
    leetcode_medium: Star,
    leetcode_easy: Zap,
    commit: GitCommit,
};

const colorMap: Record<string, string> = {
    leetcode_hard: "text-primary",
    leetcode_medium: "text-foreground",
    leetcode_easy: "text-secondary",
    commit: "text-secondary",
};

export function KillFeed({ activities }: { activities: Activity[] }) {
    return (
        <div className="card-surface h-[400px] flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
                <h3 className="section-title">Activity Feed</h3>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar">
                {activities.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                        No activity yet. Sync to get started.
                    </div>
                ) : (
                    <AnimatePresence initial={false}>
                        {activities.map((activity, index) => {
                            const Icon = iconMap[activity.type] || GitCommit;
                            return (
                                <motion.div
                                    key={activity.id}
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ delay: index * 0.03 }}
                                    className="px-5 py-4 border-b border-border/50 hover:bg-card/50 transition-colors"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`p-2 bg-background rounded ${colorMap[activity.type]}`}>
                                            <Icon size={14} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-foreground font-medium truncate">
                                                {activity.title}
                                            </p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="text-xs font-semibold text-secondary">
                                                    +{activity.xp} XP
                                                </span>
                                                <span className="text-[10px] text-muted-foreground">
                                                    {activity.timestamp}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                )}
            </div>
        </div>
    );
}
