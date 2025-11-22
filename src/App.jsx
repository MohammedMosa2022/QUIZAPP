
import React, { useState, useEffect } from 'react';
import StartPage from './pages/StartPage';
import Quiz from './pages/Quiz';
import Result from './pages/Result';

export default function App() {
  const [page, setPage] = useState('start');
  const [difficulty, setDifficulty] = useState('easy');
  const [score, setScore] = useState(0);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 dark:text-white transition">
      <button onClick={()=>setTheme(theme==='dark'?'light':'dark')}
        className="fixed top-4 right-4 p-3 rounded-full bg-gray-200 dark:bg-gray-700 shadow-md hover:scale-110 transition">
        {theme==='light'?'🌙':'☀️'}
      </button>

      {page==='start' && <StartPage setPage={setPage} setDifficulty={setDifficulty}/>}
      {page==='quiz' && <Quiz setPage={setPage} difficulty={difficulty} setScore={setScore}/>}
      {page==='result' && <Result score={score} setPage={setPage}/>}
    </div>
  );
}
