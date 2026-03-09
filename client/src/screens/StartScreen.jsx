import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGameState } from '../context/GameStateContext';
import { playSound } from '../utils/audio';

export default function StartScreen() {
    const navigate = useNavigate();
    const { setPlayerName, resetGame } = useGameState();
    const [nameInput, setNameInput] = useState('');

    const startGame = () => {
        playSound('click');
        if (nameInput.trim()) {
            setPlayerName(nameInput.trim());
        }
        resetGame();
        navigate('/story');
    };

    return (
        <div className="flex flex-col items-center justify-center h-full min-h-[80vh]">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="text-center"
            >
                <h1 className="text-6xl font-black mb-4 glitch text-glow font-cyber" data-text="CYBER DETECTIVE">
                    CYBER DETECTIVE
                </h1>
                <p className="text-xl text-neonBlue mb-12 font-code">
                    Stop the DarkByte cyber attack before midnight.
                </p>

                <div className="flex flex-col items-center space-y-6 max-w-sm w-full mx-auto">
                    <input
                        type="text"
                        placeholder="ENTER AGENT NAME..."
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        className="w-full bg-black/50 border border-neonBlue rounded px-4 py-3 text-neonBlue text-center font-code focus:outline-none focus:ring-2 focus:ring-neonPurple uppercase"
                    />

                    <button
                        onClick={startGame}
                        className="w-full relative px-8 py-4 font-bold text-white bg-transparent border-2 border-neonBlue rounded overflow-hidden group hover:shadow-[0_0_20px_#00d2ff] transition-all duration-300"
                    >
                        <span className="absolute inset-0 bg-neonBlue/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
                        <span className="relative text-xl tracking-wider">PLAY GAME</span>
                    </button>

                    <button
                        onClick={() => { playSound('click'); navigate('/leaderboard'); }}
                        className="w-full border-2 border-neonPurple text-neonPurple px-8 py-3 rounded hover:bg-neonPurple/20 hover:shadow-[0_0_15px_#b026ff] transition-all tracking-widest font-bold"
                    >
                        LEADERBOARD
                    </button>

                    <button onClick={() => playSound('error')} className="w-full border border-gray-600 text-gray-400 px-8 py-2 rounded hover:text-white transition-all tracking-widest">
                        SETTINGS
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
