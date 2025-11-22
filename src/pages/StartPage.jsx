
import React from 'react';
export default function StartPage({ setPage, setDifficulty }) {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen p-10">
      <h1 className="text-4xl font-bold mb-4">Math Quiz</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-8">
        اختبر مهاراتك في الرياضيات حسب مستوى الصعوبة
      </p>

      <div className="bg-white dark:bg-gray-800 shadow-xl p-6 rounded-2xl w-80">
        <label className="block mb-2 font-semibold">اختر مستوى الصعوبة:</label>

        <select
          className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="easy">سهل</option>
          <option value="medium">متوسط</option>
          <option value="hard">صعب</option>
        </select>

        <button
          onClick={() => setPage('quiz')}
          className="w-full mt-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition"
        >
          ابدأ الآن
        </button>
      </div>
    </div>
  );
}
