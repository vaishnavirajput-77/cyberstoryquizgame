import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function StoryScreen() {
    const navigate = useNavigate();
    const [typedText, setTypedText] = useState('');

    const text = "A dangerous hacker group called DarkByte is planning a cyber attack tonight. You are the only cyber security expert who can stop them.";

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setTypedText(text.slice(0, index));
            index++;
            if (index > text.length) clearInterval(interval);
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
            <div className="max-w-3xl w-full bg-black/80 border-t-2 border-b-2 border-neonBlue p-8 shadow-[0_0_30px_rgba(0,210,255,0.2)]">
                <h2 className="text-3xl text-neonPurple mb-6 font-bold tracking-widest text-center">INCOMING TRANSMISSION...</h2>

                <div className="min-h-[120px]">
                    <p className="text-2xl leading-relaxed text-green-400 font-code">
                        &gt; {typedText}
                        <span className="animate-pulse">_</span>
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: typedText.length >= text.length ? 1 : 0 }}
                    transition={{ duration: 1 }}
                    className="mt-12 text-center"
                >
                    <button
                        onClick={() => navigate('/level1')}
                        disabled={typedText.length < text.length}
                        className="px-10 py-4 border-2 border-[#00d2ff] text-[#00d2ff] hover:bg-[#00d2ff]/20 text-xl font-bold uppercase transition-all shadow-[0_0_15px_rgba(0,210,255,0.5)]"
                    >
                        Start Mission
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
