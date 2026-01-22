"use client";

import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";

interface RankUpProps {
    newRank: string;
    onComplete: () => void;
}

export function RankUpAnimation({ newRank, onComplete }: RankUpProps) {
    const [show, setShow] = useState(true);

    useEffect(() => {
        // Launch confetti
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min: number, max: number) {
            return Math.random() * (max - min) + min;
        }

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        const timer = setTimeout(() => {
            setShow(false);
            onComplete();
        }, 6000);

        return () => {
            clearInterval(interval);
            clearTimeout(timer);
        };
    }, [onComplete]);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md"
                >
                    <motion.div
                        initial={{ scale: 0.5, rotate: -10 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", bounce: 0.5 }}
                        className="text-center"
                    >
                        <motion.div
                            animate={{
                                scale: [1, 1.1, 1],
                                filter: ["drop-shadow(0 0 0px #ff4655)", "drop-shadow(0 0 30px #ff4655)", "drop-shadow(0 0 0px #ff4655)"]
                            }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                        >
                            <h2 className="text-8xl font-black text-white uppercase tracking-tighter mb-2 italic leading-none">
                                PROMOTED
                            </h2>
                        </motion.div>
                        <div className="h-1 w-full bg-[#ff4655] my-4" />
                        <h3 className="text-4xl font-black text-[#ece8e1] uppercase tracking-[0.2em]">
                            {newRank}
                        </h3>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
