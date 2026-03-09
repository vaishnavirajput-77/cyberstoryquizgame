import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGameState } from '../context/GameStateContext';

export default function EndingScreen() {
    const navigate = useNavigate();
    const { score, timeRemaining, decisions, playerName, resetGame } = useGameState();
    const [submitted, setSubmitted] = useState(false);

    const getEndingType = () => {
        if (decisions.boss_defeated && timeRemaining > 0) return 'HERO';
        if (decisions.boss_defeated && timeRemaining <= 0) return 'NEUTRAL';
        return 'BAD';
    };

    const ending = getEndingType();

    useEffect(() => {
        const saveScore = async () => {
            try {
                await fetch('http://localhost:5000/api/leaderboard', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name: playerName, score: score + (timeRemaining * 2) }) // Bonus for time
                });
                setSubmitted(true);
            } catch (err) {
                console.error("Failed to save score");
            }
        };
        if (!submitted) saveScore();
    }, [playerName, score, timeRemaining, submitted]);

    const config = {
        HERO: {
            title: "MISSION ACCOMPLISHED",
            color: "text-green-500",
            border: "border-green-500",
            desc: "You successfully initiated the override sequence before midnight. Primary cyber power grids secured. DarkByte has been neutralized."
        },
        NEUTRAL: {
            title: "ATTACK DELAYED",
            color: "text-yellow-500",
            border: "border-yellow-500",
            desc: "You stopped the main attack, but DarkByte escaped with the grid schemas. They will return. Be prepared."
        },
        BAD: {
            title: "SYSTEM COMPROMISED",
            color: "text-red-600",
            border: "border-red-600",
            desc: "Midnight struck. DarkByte successfully hacked the power grid. Total blackout across the continent."
        }
    };

    const { title, color, border, desc } = config[ending];
    const finalScore = score + Math.max(0, timeRemaining * 2);

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className={`w-full max-w-2xl bg-[#0a0a00] border-t-8 border-b-8 ${border} p-12 text-center shadow-2xl relative`}
            >
                <h2 className={`text-6xl ${color} font-black mb-6 glitch uppercase`} data-text={title}>
                    {title}
                </h2>

                <p className="text-xl mb-12 font-code text-gray-300 tracking-wide leading-relaxed">
                    {desc}
                </p>

                <div className="mb-12 p-6 bg-black/60 border border-gray-700">
                    <p className="text-2xl font-bold font-code text-white mb-2">AGENT: <span className="text-neonBlue">{playerName}</span></p>
                    <p className="text-2xl font-bold font-code text-white mb-2">FINAL SCORE: <span className="text-neonPurple">{finalScore} PTS</span></p>
                    <p className="text-lg font-code text-gray-400">Bonus time multiplied. Leaderboard updated.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <button
                        onClick={() => { resetGame(); navigate('/'); }}
                        className={`px-8 py-4 border-2 ${border} ${color} hover:bg-white/10 font-bold uppercase transition-all tracking-widest`}
                    >
                        PLAY AGAIN
                    </button>
                    <button
                        onClick={() => navigate('/leaderboard')}
                        className={`px-8 py-4 border-2 border-neonBlue text-neonBlue hover:bg-neonBlue/10 font-bold uppercase transition-all tracking-widest`}
                    >
                        VIEW LEADERBOARD
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
