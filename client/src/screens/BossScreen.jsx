import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGameState } from '../context/GameStateContext';
import { playSound } from '../utils/audio';

export default function BossScreen() {
    const navigate = useNavigate();
    const { addScore, subtractScore, timeRemaining, penalizeTime, addDecision } = useGameState();

    const [timeLeft, setTimeLeft] = useState(45);
    const [hintUsed, setHintUsed] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [message, setMessage] = useState('');
    const QUESTIONS = [
        { code: "01001000 01001001", hint: "The binary translates to ASCII characters.", answer: "hi" },
        { code: "01000010 01011001 01000101", hint: "The binary translates to ASCII characters.", answer: "bye" },
        { code: "01001000 01000001 01000011 01001011", hint: "The binary translates to ASCII characters.", answer: "hack" },
        { code: "01010010 01001111 01001111 01010100", hint: "The binary translates to ASCII characters.", answer: "root" },
    ];

    const [question, setQuestion] = useState(null);

    useEffect(() => {
        setQuestion(QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)]);
        playSound('boss');
    }, []);

    useEffect(() => {
        if (timeLeft <= 0 || timeRemaining <= 0) {
            handleTimeout();
            return;
        }
        const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        return () => clearInterval(timer);
    }, [timeLeft, timeRemaining]);

    const useHint = () => {
        if (!hintUsed && question) {
            setHintUsed(true);
            subtractScore(10);
            setMessage(`Hint: ${question.hint}`);
        }
    };

    const submitAnswer = () => {
        const cleaned = inputValue.trim().toLowerCase();
        if (cleaned === question?.answer.toLowerCase()) {
            playSound('success');
            addScore(100);
            addDecision('boss_defeated', true);
            setMessage("FIREWALL BREACHED. OVERRIDE SUCCESSFUL.");
            setTimeout(() => navigate('/ending'), 2500);
        } else {
            handleWrong();
        }
    };

    const handleWrong = () => {
        playSound('error');
        subtractScore(20);
        penalizeTime(30);
        setMessage("INCORRECT PASSWORD.");
        setTimeout(() => {
            setMessage('');
            setTimeLeft(45);
            setInputValue('');
        }, 2000);
    };

    const handleTimeout = () => {
        addDecision('boss_defeated', false);
        navigate('/ending');
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
            <div className="absolute top-4 right-4 text-2xl font-black font-code text-red-600 animate-pulse">
                Global Time: {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-4xl bg-[#110000] border-2 border-red-600 p-10 shadow-[0_0_40px_rgba(220,38,38,0.5)] relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>

                <h2 className="text-4xl text-center mb-4 font-black text-red-600 glitch" data-text="FINAL BOSS: MAIN FIREWALL">FINAL BOSS: MAIN FIREWALL</h2>

                <div className="flex justify-between items-center mb-8 pb-4 border-b border-red-900">
                    <span className="text-2xl text-red-500 font-code font-bold animate-pulse">
                        Local Override Timer: 00:{timeLeft.toString().padStart(2, '0')}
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
                    <p className="text-gray-400 mb-4 uppercase tracking-widest text-lg">Decrypt the administrator password to stop DarkByte.</p>
                    <div className="bg-black border border-red-800 p-8 shadow-inner relative">
                        <p className="text-4xl md:text-5xl font-code text-white tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] break-words w-full">
                            {question?.code}
                        </p>
                    </div>
                </div>

                <div className="flex flex-col space-y-6">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => {
                            playSound('type');
                            setInputValue(e.target.value);
                        }}
                        placeholder="ENTER PASSWORD STRING..."
                        className="p-4 bg-transparent border-b-4 border-red-600 focus:border-white focus:outline-none text-3xl font-code text-center w-full focus:shadow-[0_0_20px_rgba(255,255,255,0.2)] text-white"
                        onKeyDown={(e) => e.key === 'Enter' && submitAnswer()}
                    />
                    <button
                        onClick={submitAnswer}
                        className="py-6 border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-black uppercase text-2xl tracking-widest transition-all shadow-[0_0_15px_rgba(220,38,38,0.7)]"
                    >
                        INITIATE OVERRIDE
                    </button>
                </div>

                {message && (
                    <div className="mt-8 text-center text-2xl font-black font-code"
                        style={{ color: message.includes('INCORRECT') ? '#ef4444' : (message.includes('Hint') ? '#eab308' : '#22c55e') }}>
                        {message}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
