import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StartScreen from './screens/StartScreen';
import StoryScreen from './screens/StoryScreen';
import Level1Screen from './screens/Level1Screen';
import DecisionScreen from './screens/DecisionScreen';
import Level2Screen from './screens/Level2Screen';
import Level3Screen from './screens/Level3Screen';
import BossScreen from './screens/BossScreen';
import EndingScreen from './screens/EndingScreen';
import LeaderboardScreen from './screens/LeaderboardScreen';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col font-cyber overflow-hidden relative crt">
                {/* Animated Background Overlay */}
                <div className="scanline"></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cyber-hacker.png')] opacity-10 pointer-events-none"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0a0f] pointer-events-none z-0"></div>

                <div className="z-10 flex-grow flex flex-col p-4 w-full max-w-4xl mx-auto">
                    <Routes>
                        <Route path="/" element={<StartScreen />} />
                        <Route path="/story" element={<StoryScreen />} />
                        <Route path="/level1" element={<Level1Screen />} />
                        <Route path="/decision" element={<DecisionScreen />} />
                        <Route path="/level2" element={<Level2Screen />} />
                        <Route path="/level3" element={<Level3Screen />} />
                        <Route path="/boss" element={<BossScreen />} />
                        <Route path="/ending" element={<EndingScreen />} />
                        <Route path="/leaderboard" element={<LeaderboardScreen />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

export default App;
