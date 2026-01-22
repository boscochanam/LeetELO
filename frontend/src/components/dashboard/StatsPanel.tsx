"use client";

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";
import { Target, Zap, GitCommit, Github, ExternalLink } from "lucide-react";

interface StatsPanelProps {
    totalXP: number;
    githubUrl?: string;
}

const skillData = [
    { subject: 'DSA', A: 120, fullMark: 150 },
    { subject: 'Systems', A: 98, fullMark: 150 },
    { subject: 'Math', A: 86, fullMark: 150 },
    { subject: 'ML', A: 99, fullMark: 150 },
    { subject: 'Consistency', A: 85, fullMark: 150 },
];

const objectives = [
    { id: 1, text: "Solve 1 Hard problem", icon: Target, completed: false },
    { id: 2, text: "Commit 3 times", icon: GitCommit, completed: true },
    { id: 3, text: "Sync today's progress", icon: Zap, completed: true },
];

export function StatsPanel({ totalXP, githubUrl }: StatsPanelProps) {
    return (
        <div className="space-y-6">
            {/* Linked Accounts */}
            {githubUrl && (
                <div className="card-surface p-5">
                    <h3 className="section-title mb-4">Linked Accounts</h3>
                    <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 bg-background hover:bg-card border border-border transition-colors group"
                    >
                        <div className="flex items-center gap-3">
                            <Github className="w-5 h-5 text-white" />
                            <span className="text-xs font-bold uppercase tracking-widest text-[#ece8e1]">
                                GitHub Profile
                            </span>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </a>
                </div>
            )}

            {/* Skill Radar */}
            <div className="card-surface p-5">
                <h3 className="section-title mb-4">Proficiencies</h3>
                <div className="h-[220px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={skillData}>
                            <PolarGrid stroke="#2d333b" strokeOpacity={0.6} />
                            <PolarAngleAxis
                                dataKey="subject"
                                tick={{ fill: '#768390', fontSize: 10, fontWeight: 500 }}
                            />
                            <Radar
                                name="Skills"
                                dataKey="A"
                                stroke="#ff4655"
                                fill="#ff4655"
                                fillOpacity={0.15}
                                strokeWidth={2}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Objectives */}
            <div className="card-surface p-5">
                <h3 className="section-title mb-4">Daily Objectives</h3>
                <ul className="space-y-3">
                    {objectives.map((obj) => (
                        <li
                            key={obj.id}
                            className={`flex items-center gap-3 text-sm ${obj.completed ? 'text-secondary' : 'text-muted-foreground'
                                }`}
                        >
                            <div className={`w-5 h-5 flex items-center justify-center ${obj.completed ? 'text-secondary' : 'text-primary'
                                }`}>
                                {obj.completed ? (
                                    <div className="w-2 h-2 bg-secondary rounded-full" />
                                ) : (
                                    <div className="w-2 h-2 border border-primary rounded-full" />
                                )}
                            </div>
                            <span className={obj.completed ? 'line-through opacity-60' : ''}>
                                {obj.text}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Quick Stats */}
            <div className="card-surface p-5">
                <h3 className="section-title mb-4">Statistics</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-2xl font-bold text-foreground">
                            {totalXP.toLocaleString()}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                            Total XP
                        </p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-foreground">
                            {Math.floor(totalXP / 1000) + 1}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                            Level
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
