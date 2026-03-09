import React, { createContext, useState, useContext } from 'react';

const GameStateContext = createContext();

export const useGameState = () => useContext(GameStateContext);

export const GameStateProvider = ({ children }) => {
    const [score, setScore] = useState(0);
    const [playerName, setPlayerName] = useState('Detective');
    const [decisions, setDecisions] = useState({});
    const [timeRemaining, setTimeRemaining] = useState(600); // 10 minutes total game time

    const addScore = (points) => setScore((prev) => prev + points);
    const subtractScore = (points) => setScore((prev) => prev - points);
    const addDecision = (key, value) => setDecisions((prev) => ({ ...prev, [key]: value }));
    const penalizeTime = (seconds) => setTimeRemaining((prev) => Math.max(0, prev - seconds));

    const resetGame = () => {
        setScore(0);
        setDecisions({});
        setTimeRemaining(600);
    };

    return (
        <GameStateContext.Provider value={{
            score, addScore, subtractScore,
            playerName, setPlayerName,
            decisions, addDecision,
            timeRemaining, penalizeTime, setTimeRemaining,
            resetGame
        }}>
            {children}
        </GameStateContext.Provider>
    );
};
