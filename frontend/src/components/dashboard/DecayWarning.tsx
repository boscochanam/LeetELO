"use client";

import { motion } from "framer-motion";
import { AlertTriangle, X } from "lucide-react";
import { useState } from "react";

export function DecayWarning({ isAtRisk }: { isAtRisk: boolean }) {
    const [dismissed, setDismissed] = useState(false);

    if (!isAtRisk || dismissed) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm"
        >
            <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <AlertTriangle className="w-4 h-4 text-white" />
                    <p className="text-sm font-medium text-white">
                        <span className="font-bold">Rank at Risk</span>
                        <span className="opacity-80 ml-2">
                            Inactivity detected. Complete an activity to maintain your standing.
                        </span>
                    </p>
                </div>
                <button
                    onClick={() => setDismissed(true)}
                    className="p-1 hover:bg-white/10 rounded transition-colors"
                >
                    <X className="w-4 h-4 text-white" />
                </button>
            </div>
        </motion.div>
    );
}
