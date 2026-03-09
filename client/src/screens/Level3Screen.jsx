import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameState } from '../context/GameStateContext';
import { playSound } from '../utils/audio';

export default function Level3Screen() {
    const navigate = useNavigate();
    const { addScore, subtractScore, timeRemaining, penalizeTime } = useGameState();

    const [phase, setPhase] = useState('memorize'); // memorize, question
    const [timeLeft, setTimeLeft] = useState(5);
    const [questionTimeLeft, setQuestionTimeLeft] = useState(15);
    const [hintUsed, setHintUsed] = useState(false);
    const [message, setMessage] = useState('');

    const ALL_OBJECTS = ['Laptop', 'USB', 'Keycard', 'Phone', 'Server', 'Lock', 'Firewall', 'Router', 'Switch', 'Gateway'];
    const [objects, setObjects] = useState([]);
    const [targetIndex, setTargetIndex] = useState(0);

    // Initialize random objects on mount
    useEffect(() => {
        const shuffled = [...ALL_OBJECTS].sort(() => 0.5 - Math.random());
        const selectedObjects = shuffled.slice(0, 6);
        setObjects(selectedObjects);
        setTargetIndex(Math.floor(Math.random() * 6));
    }, []);

    const answer = objects[targetIndex] || '';

    useEffect(() => {
        if (phase === 'memorize') {
            if (timeLeft <= 0) {
                setPhase('question');
                return;
            }
            const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
            return () => clearInterval(timer);
        } else if (phase === 'question') {
            if (questionTimeLeft <= 0) {
                handleWrong();
                return;
            }
            const timer = setInterval(() => setQuestionTimeLeft(prev => prev - 1), 1000);
            return () => clearInterval(timer);
        }
    }, [phase, timeLeft, questionTimeLeft]);

    const useHint = () => {
        if (!hintUsed && phase === 'question' && answer) {
            setHintUsed(true);
            subtractScore(10);
            setMessage(`Hint: It starts with '${answer.substring(0, 3)}...'.`);
        }
    };

    const submitAnswer = (obj) => {
        if (obj.toLowerCase() === answer.toLowerCase()) {
            playSound('success');
            addScore(50);
            setMessage("MEMORY VALIDATED.");
            setTimeout(() => navigate('/boss'), 2000);
        } else {
            handleWrong();
        }
    };

    const handleWrong = () => {
        playSound('error');
        subtractScore(20);
        penalizeTime(30);
        setMessage("MEMORY CORRUPTED. Time penalty applied.");
        setTimeout(() => {
            setMessage('');
            setPhase('memorize');
            setTimeLeft(5);
            setQuestionTimeLeft(15);
            // Re-roll on retry
            const shuffled = [...ALL_OBJECTS].sort(() => 0.5 - Math.random());
            setObjects(shuffled.slice(0, 6));
            setTargetIndex(Math.floor(Math.random() * 6));
        }, 2000);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
            <div className="absolute top-4 right-4 text-xl font-code text-green-500">
                Global Time: {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-2xl bg-[#0a0a0f] border border-green-500 p-8 shadow-[0_0_20px_rgba(34,197,94,0.3)]"
            >
                <h2 className="text-3xl text-center mb-2 font-bold text-green-500">LEVEL 3: MEMORY BUFFER</h2>

                {phase === 'memorize' ? (
                    <div>
                        <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-800">
                            <span className="text-xl text-yellow-500 font-code font-bold animate-pulse">
                                SCAN TIME REMAINING: 00:{timeLeft.toString().padStart(2, '0')}
                            </span>
                        </div>
                        <p className="text-center font-code mb-8 text-gray-300">MEMORIZE THE ASSETS:</p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {objects.map((obj, i) => (
                                <div key={i} className="bg-gray-800 p-4 border border-green-500 text-center font-code text-xl font-bold shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                                    {obj}
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div>
                        <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-800">
                            <span className="text-xl text-red-500 font-code font-bold animate-pulse">
                                Local Timer: 00:{questionTimeLeft.toString().padStart(2, '0')}
                            </span>
                            <button
                                onClick={useHint}
                                disabled={hintUsed}
                                className="text-yellow-400 hover:text-yellow-200 uppercase text-sm font-bold disabled:opacity-50"
                            >
                                Request Hint (-10 pts)
                            </button>
                        </div>

                        <p className="text-center text-3xl font-code mb-10 text-white tracking-widest leading-loose">
                            "What was the <span className="text-green-500 font-black">{targetIndex + 1}{targetIndex === 0 ? 'st' : targetIndex === 1 ? 'nd' : targetIndex === 2 ? 'rd' : 'th'}</span> object?"
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {[...objects].sort(() => Math.random() - 0.5).map((obj, i) => (
                                <button
                                    key={i}
                                    onClick={() => submitAnswer(obj)}
                                    className="p-4 border border-gray-700 hover:border-green-500 hover:bg-green-500/20 text-xl font-code transition-all"
                                >
                                    {obj}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {message && (
                    <div className="mt-8 text-center text-xl font-bold font-code"
                        style={{ color: message.includes('CORRUPTED') ? '#ef4444' : (message.includes('Hint') ? '#eab308' : '#22c55e') }}>
                        {message}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
