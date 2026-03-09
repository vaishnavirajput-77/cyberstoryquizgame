import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGameState } from '../context/GameStateContext';
import { playSound } from '../utils/audio';

export default function DecisionScreen() {
    const navigate = useNavigate();
    const { addDecision, penalizeTime } = useGameState();
    const [feedback, setFeedback] = useState('');

    const handleChoice = (choice) => {
        playSound('click');
        addDecision('route_1', choice);
        if (choice === 'hack_server') {
            navigate('/level2');
        } else if (choice === 'track_ip') {
            navigate('/level3');
        } else if (choice === 'police') {
            playSound('error');
            setFeedback('The cyber police state they need more evidence. Time lost communicating.');
            penalizeTime(60);
            setTimeout(() => setFeedback(''), 2000);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="max-w-xl text-center border-l-4 border-r-4 border-neonPurple p-10 bg-black/60 shadow-[0_0_25px_rgba(176,38,255,0.4)]"
            >
                <h2 className="text-3xl text-neonPurple font-bold uppercase mb-6 tracking-widest">
                    CRITICAL DECISION
                </h2>
                <p className="text-xl font-code mb-12 text-gray-300">
                    "You traced the hacker's temporary node location. DarkByte is on the move."
                </p>

                <div className="flex flex-col space-y-4 w-full">
                    <button
                        onClick={() => handleChoice('hack_server')}
                        className="p-4 border border-neonBlue text-neonBlue hover:bg-neonBlue hover:text-black font-bold uppercase transition-all tracking-wide"
                    >
                        [1] Hack their server
                    </button>

                    <button
                        onClick={() => handleChoice('track_ip')}
                        className="p-4 border border-green-500 text-green-500 hover:bg-green-500 hover:text-black font-bold uppercase transition-all tracking-wide"
                    >
                        [2] Track their IP
                    </button>

                    <button
                        onClick={() => handleChoice('police')}
                        className="p-4 border border-red-500 text-red-500 hover:bg-red-500 hover:text-black font-bold uppercase transition-all tracking-wide"
                    >
                        [3] Call cyber police
                    </button>
                </div>

                {feedback && (
                    <p className="mt-8 text-red-500 font-code font-bold animate-pulse">
                        &gt; {feedback}
                    </p>
                )}
            </motion.div>
        </div>
    );
}
