"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface HeatmapGridProps {
    data: Record<string, number> | { date: string, count: number }[];
    title: string;
    icon?: any;
    colorScale?: string[];
}

export function HeatmapGrid({ data, title, icon: Icon, colorScale }: HeatmapGridProps) {
    // Generate last 12 weeks of days
    const days = useMemo(() => {
        const today = new Date();
        const result = [];
        for (let i = 83; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            result.push(d.toISOString().split('T')[0]);
        }
        return result;
    }, []);

    const normalizedData = useMemo(() => {
        if (Array.isArray(data)) {
            return data.reduce((acc, curr) => {
                acc[curr.date] = curr.count;
                return acc;
            }, {} as Record<string, number>);
        }
        return data;
    }, [data]);

    const getLevel = (count: number) => {
        if (!count) return 0;
        if (count < 2) return 1;
        if (count < 4) return 2;
        if (count < 7) return 3;
        return 4;
    };

    const colors = colorScale || [
        "bg-card/30",
        "bg-primary/20",
        "bg-primary/40",
        "bg-primary/70",
        "bg-primary"
    ];

    return (
        <div className="card-surface p-5 h-full">
            <div className="flex items-center gap-2 mb-4">
                {Icon && <Icon size={14} className="text-primary" />}
                <h3 className="section-title">{title}</h3>
            </div>

            <div className="grid grid-cols-12 gap-1.5">
                {days.map((date) => {
                    const count = normalizedData[date] || 0;
                    const level = getLevel(count);

                    return (
                        <motion.div
                            key={date}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.2, zIndex: 10 }}
                            className={`aspect-square rounded-[1px] ${colors[level]} cursor-help transition-colors`}
                            title={`${date}: ${count} actions`}
                        />
                    );
                })}
            </div>

            <div className="mt-4 flex items-center justify-end gap-1 px-1">
                <span className="text-[8px] text-muted-foreground uppercase tracking-widest mr-2">Discipline Level:</span>
                {[0, 1, 2, 3, 4].map((l) => (
                    <div key={l} className={`w-2 h-2 rounded-[1px] ${colors[l]}`} />
                ))}
            </div>
        </div>
    );
}
