import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGameState } from '../context/GameStateContext';
import { playSound } from '../utils/audio';

export default function Level1Screen() {
    const navigate = useNavigate();
    const { addScore, subtractScore, timeRemaining, penalizeTime } = useGameState();

    const [timeLeft, setTimeLeft] = useState(15);
    const [hintUsed, setHintUsed] = useState(false);
    const [message, setMessage] = useState('');

    const QUESTIONS = [
        { sequence: "2, 6, 12, 20, ", hint: "Look at the differences... +4, +6, +8, ...", options: [28, 30, 32, 26], answer: 30 },
        { sequence: "1, 1, 2, 3, 5, ", hint: "Fibonacci sequence...", options: [8, 9, 7, 6], answer: 8 },
        { sequence: "3, 9, 27, 81, ", hint: "Multiply by 3...", options: [243, 162, 324, 181], answer: 243 },
        { sequence: "100, 91, 82, 73, ", hint: "Subtract 9...", options: [64, 62, 66, 60], answer: 64 },
    ];

    const [question, setQuestion] = useState(null);

    useEffect(() => {
        setQuestion(QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)]);
    }, []);
    useEffect(() => {
        if (timeLeft <= 0) {
            handleWrong();
            return;
        }
        const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        return () => clearInterval(timer);
    }, [timeLeft]);

    const useHint = () => {
        if (!hintUsed && question) {
            setHintUsed(true);
            subtractScore(10);
            setMessage(`Hint: ${question.hint}`);
        }
    };

    const handleAnswer = (opt) => {
        if (opt === question.answer) {
            playSound('success');
            addScore(50);
            setMessage("ACCESS GRANTED.");
            setTimeout(() => navigate('/decision'), 1500);
        } else {
            handleWrong();
        }
    };

    const handleWrong = () => {
        playSound('error');
        subtractScore(20);
        penalizeTime(30); // Lose 30 global game seconds
        setMessage("ACCESS DENIED. Time penalty applied.");
        setTimeout(() => {
            setMessage('');
            setTimeLeft(15);
        }, 2000);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
            <div className="absolute top-4 right-4 text-xl font-code text-neonBlue">
                Global Time: {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl bg-[#0a0a0f] border border-[#00d2ff] p-8 shadow-[0_0_20px_rgba(0,210,255,0.3)]"
            >
                <h2 className="text-3xl text-center mb-2 font-bold text-neonBlue">LEVEL 1: SECURITY GATEWAY</h2>
                <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-800">
                    <span className="text-xl text-red-500 font-code font-bold animate-pulse">
                        Local Timer: 00:{timeLeft.toString().padStart(2, '0')}
                    </span>
                    <button
                        onClick={useHint}
                        disabled={hintUsed}
                        className="text-yellow-400 hover:text-yellow-200 uppercase text-sm font-bold disabled:opacity-50"
                    >
                        Request Hint (-10 pts)
                    </button>
                </div>

                <div className="text-center mb-10">
                    <p className="text-gray-400 mb-4 uppercase tracking-widest text-sm">Decipher the sequence</p>
                    <p className="text-5xl font-code font-bold tracking-widest">
                        {question?.sequence} <span className="text-neonPurple">?</span>
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {question?.options.map((opt, i) => (
                        <button
                            key={i}
                            onClick={() => handleAnswer(opt)}
                            className="p-4 border border-gray-700 hover:border-neonPurple hover:bg-neonPurple/10 text-2xl font-code transition-all"
                        >
                            {opt}
                        </button>
                    ))}
                </div>

                {message && (
                    <div className="mt-8 text-center text-xl font-bold font-code"
                        style={{ color: message.includes('DENIED') ? '#ef4444' : (message.includes('Hint') ? '#eab308' : '#22c55e') }}>
                        {message}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
