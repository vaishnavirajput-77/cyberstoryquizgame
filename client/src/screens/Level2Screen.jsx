import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGameState } from '../context/GameStateContext';
import { playSound } from '../utils/audio';

export default function Level2Screen() {
    const navigate = useNavigate();
    const { addScore, subtractScore, timeRemaining, penalizeTime } = useGameState();

    const [timeLeft, setTimeLeft] = useState(30);
    const [hintUsed, setHintUsed] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [message, setMessage] = useState('');
    const QUESTIONS = [
        { code: "Uifsf jt b cpnc jo uif djuz", hint: "Shift each letter back by 1 (-1 shift).", answer: "there is a bomb in the city" },
        { code: "Kqhtw xjhzwj ymj xjwajw", hint: "Shift each letter back by 5 (-5 shift).", answer: "flock secure the server" },
        { code: "V xqau dqbhv", hint: "Shift each letter forward by 10 (+10 shift, or -16).", answer: "L ngqk tajxl" },
        { code: "Dtz xmfqq sty ufxx", hint: "Shift each letter back by 5 (-5 shift).", answer: "You shall not pass" },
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

    const submitAnswer = () => {
        const cleaned = inputValue.trim().toLowerCase();
        if (cleaned === question?.answer.toLowerCase()) {
            playSound('success');
            addScore(50);
            setMessage("DECRYPTION SUCCESSFUL.");
            setTimeout(() => navigate('/boss'), 2000);
        } else {
            handleWrong();
        }
    };

    const handleWrong = () => {
        playSound('error');
        subtractScore(20);
        penalizeTime(30);
        setMessage("INVALID DECRYPTION. Time penalty applied.");
        setTimeout(() => {
            setMessage('');
            setTimeLeft(30);
            setInputValue('');
        }, 2000);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
            <div className="absolute top-4 right-4 text-xl font-code text-neonPurple">
                Global Time: {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
            </div>

            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="w-full max-w-2xl bg-[#0a0a0f] border border-neonPurple p-8 shadow-[0_0_20px_rgba(176,38,255,0.3)]"
            >
                <h2 className="text-3xl text-center mb-2 font-bold text-neonPurple">LEVEL 2: CYPHER DECRYPTION</h2>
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

                <div className="text-center mb-8">
                    <p className="text-gray-400 mb-2 uppercase tracking-widest text-sm">Intercepted Message String:</p>
                    <div className="bg-black border border-gray-700 p-6 mb-6">
                        <p className="text-3xl font-code text-green-400 tracking-widest bg-black/50 overflow-hidden break-words">
                            {question?.code}
                        </p>
                    </div>
                </div>

                <div className="flex flex-col space-y-4">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => {
                            playSound('type');
                            setInputValue(e.target.value);
                        }}
                        placeholder="ENTER DECRYPTED MESSAGE..."
                        className="p-4 bg-transparent border-b-2 border-neonPurple focus:border-neonBlue focus:outline-none text-xl font-code text-center w-full focus:shadow-[0_0_10px_rgba(0,210,255,0.3)]"
                        onKeyDown={(e) => e.key === 'Enter' && submitAnswer()}
                    />
                    <button
                        onClick={submitAnswer}
                        className="py-4 border border-neonPurple text-neonPurple hover:bg-neonPurple/20 hover:text-white font-bold uppercase tracking-widest"
                    >
                        EXECUTE DECRYPTION
                    </button>
                </div>

                {message && (
                    <div className="mt-8 text-center text-xl font-bold font-code"
                        style={{ color: message.includes('INVALID') ? '#ef4444' : (message.includes('Hint') ? '#eab308' : '#22c55e') }}>
                        {message}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
