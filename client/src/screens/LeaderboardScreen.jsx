import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function LeaderboardScreen() {
    const navigate = useNavigate();
    const [leaders, setLeaders] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/leaderboard')
            .then(res => res.json())
            .then(data => setLeaders(data))
            .catch(err => console.error("Failed to fetch leaderboard. Make sure backend is running.", err));
    }, []);

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-3xl bg-black border border-[#b026ff] p-10 shadow-[0_0_30px_rgba(176,38,255,0.4)]"
            >
                <h2 className="text-5xl text-center font-black text-[#b026ff] mb-12 uppercase tracking-[0.2em] glitch" data-text="GLOBAL NETWORK RANKINGS">
                    GLOBAL NETWORK RANKINGS
                </h2>

                <div className="bg-[#0a0a0f] border border-gray-800 p-6 mb-10 max-h-[400px] overflow-y-auto">
                    {leaders.length === 0 ? (
                        <p className="text-center font-code text-neonBlue text-xl animate-pulse py-10">SEARCHING DATABASE...</p>
                    ) : (
                        <ul className="space-y-4">
                            <AnimatePresence>
                                {leaders.map((player, index) => (
                                    <motion.li
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ delay: index * 0.1 }}
                                        key={index}
                                        className={`flex justify-between items-center p-4 border font-code text-xl ${index === 0 ? 'border-[#00d2ff] bg-[#00d2ff]/10 text-white shadow-[0_0_15px_#00d2ff]' : 'border-gray-800 text-gray-300'}`}
                                    >
                                        <div className="flex items-center space-x-6">
                                            <span className={`font-black ${index === 0 ? 'text-[#00d2ff]' : 'text-gray-500'}`}>
                                                {String(index + 1).padStart(2, '0')}.
                                            </span>
                                            <span className="uppercase tracking-widest">{player.name}</span>
                                        </div>
                                        <div className="font-black text-right min-w-[100px]">
                                            {player.score} <span className="text-sm font-normal text-gray-500">PTS</span>
                                        </div>
                                    </motion.li>
                                ))}
                            </AnimatePresence>
                        </ul>
                    )}
                </div>

                <div className="text-center">
                    <button
                        onClick={() => navigate('/')}
                        className="px-12 py-4 border-2 border-white text-white hover:bg-white hover:text-black font-bold uppercase transition-all tracking-widest text-xl shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                    >
                        RETURN TO TERMINAL
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
