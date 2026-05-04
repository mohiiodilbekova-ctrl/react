/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useMemo, memo, useEffect } from 'react';
import { 
  Calculator, 
  User, 
  MousePointer2, 
  Plus, 
  Search, 
  Sigma,
  Code2,
  ChevronRight,
  RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';

// --- TASK 1.3: Memoized Button ---
const MemoizedButton = memo(({ onClick, children, label }: { onClick: () => void, children: React.ReactNode, label: string }) => {
  console.log(`[Component Render]: MemoizedButton (${label}) rendered`);
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
    >
      {children}
      <span>{label}</span>
    </button>
  );
});

export default function App() {
  // --- Task 1.1 states ---
  const [useCallbackCount, setUseCallbackCount] = useState(0);
  
  // LOG for Task 1.1: Triggers on every render of App
  useEffect(() => {
    console.log("[Render Log]: App rendered (Task 1.1 check)");
  });

  const incrementTask1 = useCallback(() => {
    setUseCallbackCount((prev) => prev + 1);
  }, []);

  // --- Task 1.2 states ---
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  
  const getFullName = useCallback(() => {
    return `${firstName} ${lastName}`.trim();
  }, [firstName, lastName]);

  // --- Task 1.3 states ---
  const [dummyCount, setDummyCount] = useState(0);
  const handleDummyClick = useCallback(() => {
    setDummyCount(c => c + 1);
  }, []);

  // --- Task 2.1 states ---
  const [nValue, setNValue] = useState(0);
  const [otherState, setOtherState] = useState(0);
  
  const sumOfN = useMemo(() => {
    console.log("[useMemo Calculation]: Calculating sum 1 to N...");
    let sum = 0;
    for (let i = 1; i <= nValue; i++) {
      sum += i;
    }
    return sum;
  }, [nValue]);

  // --- Task 2.2 states ---
  const initialStrings = ['Olma', 'Banan', 'Gilos', 'Dovcha', 'Eshakmiya', 'Feyxoa', 'Gullar', 'Hububur'];
  const [search, setSearch] = useState('');
  
  const filteredList = useMemo(() => {
    console.log("[useMemo Calculation]: Filtering and upper-casing strings...");
    return initialStrings
      .map(s => s.toUpperCase())
      .filter(s => s.toLowerCase().includes(search.toLowerCase()));
  }, [search]);

  // --- Task 2.3 states ---
  const [numA, setNumA] = useState(0);
  const [numB, setNumB] = useState(0);
  
  const calcResults = useMemo(() => {
    console.log("[useMemo Calculation]: Performing arithmetic operations...");
    return {
      sum: numA + numB,
      diff: numA - numB,
      prod: numA * numB,
      div: numB !== 0 ? (numA / numB).toFixed(2) : 'Bölish mumkin emas'
    };
  }, [numA, numB]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header */}
        <header className="space-y-2 border-b border-slate-200 pb-6">
          <h1 className="text-4xl font-bold tracking-tight text-slate-800 flex items-center gap-3">
            <Code2 className="text-blue-600" />
            React Hooks Lab
          </h1>
          <p className="text-slate-500">useCallback va useMemo bo'yicha amaliy topshiriqlar echimi</p>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full uppercase tracking-wider">React 19</span>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full uppercase tracking-wider">Homework Solutions</span>
          </div>
        </header>

        {/* SECTION 1: useCallback */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold border-l-4 border-blue-600 pl-4">1. useCallback Topshiriqlari</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Task 1.1: Sanoq State */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4"
            >
              <div className="flex items-center justify-between text-blue-600">
                <RefreshCw size={24} />
                <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded">1.1</span>
              </div>
              <h3 className="font-semibold text-lg">Sanoq Component</h3>
              <p className="text-sm text-slate-500">useCallback bilan o'ralgan oshirish funktsiyasi. (Konsolni tekshiring)</p>
              <div className="flex items-center gap-4">
                <span className="text-3xl font-mono font-bold text-slate-700">{useCallbackCount}</span>
                <button 
                  onClick={incrementTask1}
                  className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>
            </motion.div>

            {/* Task 1.2: FullName Form */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4"
            >
              <div className="flex items-center justify-between text-emerald-600">
                <User size={24} />
                <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded">1.2</span>
              </div>
              <h3 className="font-semibold text-lg">Ism-Familiya Formasi</h3>
              <div className="space-y-2">
                <input 
                  type="text" 
                  placeholder="Ism" 
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <input 
                  type="text" 
                  placeholder="Familiya" 
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
              <div className="pt-2">
                <p className="text-xs text-slate-400 uppercase font-bold">To'liq ism (useCallback):</p>
                <p className="text-lg font-medium text-emerald-600">{getFullName() || '...'}</p>
              </div>
            </motion.div>

            {/* Task 1.3: Memoized Component */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4"
            >
              <div className="flex items-center justify-between text-purple-600">
                <MousePointer2 size={24} />
                <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded">1.3</span>
              </div>
              <h3 className="font-semibold text-lg">Memoized Tugma</h3>
              <p className="text-sm text-slate-500">Ota komponent render bo'lganda bu tugma re-render bo'lmaydi.</p>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <MemoizedButton onClick={handleDummyClick} label="Target Button" />
                </div>
                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <p className="text-xs text-slate-400">Ota komponentni render qilish:</p>
                  <button 
                    onClick={() => setDummyCount(c => c + 1)}
                    className="text-xs px-2 py-1 bg-slate-100 rounded hover:bg-slate-200"
                  >
                    Oddiy State o'zgartirish ({dummyCount})
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: useMemo */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold border-l-4 border-orange-500 pl-4">2. useMemo Topshiriqlari</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Task 2.1: Sum 1..N */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4"
            >
              <div className="flex items-center justify-between text-orange-600">
                <Sigma size={24} />
                <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded">2.1</span>
              </div>
              <h3 className="font-semibold text-lg">1 dan N gacha Yig'indi</h3>
              <div className="space-y-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-400 underline decoration-orange-200">N QIYMATI</label>
                  <input 
                    type="number" 
                    value={nValue}
                    onChange={(e) => setNValue(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg text-lg font-mono outline-none border focus:border-orange-500 transition-all"
                  />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-bold">Yig'indi (useMemo):</p>
                  <p className="text-3xl font-bold text-orange-600">{sumOfN}</p>
                </div>
                <div className="pt-2">
                  <button 
                    onClick={() => setOtherState(c => c + 1)}
                    className="text-[10px] uppercase font-bold text-slate-400 hover:text-slate-600 flex items-center gap-1"
                  >
                    Boshqa state ({otherState}) - Hisoblash qayta ishlamaydi!
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Task 2.2: Filter Arrays */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4"
            >
              <div className="flex items-center justify-between text-indigo-600">
                <Search size={24} />
                <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded">2.2</span>
              </div>
              <h3 className="font-semibold text-lg">Filtrli Ro'yxat</h3>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={14} className="text-slate-400" />
                </div>
                <input 
                  type="text" 
                  placeholder="Saralash..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 rounded-lg text-sm outline-none border focus:border-indigo-500 transition-all"
                />
              </div>
              <div className="h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 space-y-1">
                {filteredList.map((item, index) => (
                  <div key={index} className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded flex items-center gap-2">
                    <ChevronRight size={10} />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Task 2.3: Calculator */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4"
            >
              <div className="flex items-center justify-between text-red-600">
                <Calculator size={24} />
                <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded">2.3</span>
              </div>
              <h3 className="font-semibold text-lg">Kichik Kalkulyator</h3>
              <div className="grid grid-cols-2 gap-2">
                <input 
                  type="number" 
                  value={numA}
                  onChange={(e) => setNumA(parseInt(e.target.value) || 0)}
                  className="px-2 py-2 bg-slate-50 border rounded-lg text-center font-mono outline-none focus:ring-2 focus:ring-red-100"
                  placeholder="Son A"
                />
                <input 
                  type="number" 
                  value={numB}
                  onChange={(e) => setNumB(parseInt(e.target.value) || 0)}
                  className="px-2 py-2 bg-slate-50 border rounded-lg text-center font-mono outline-none focus:ring-2 focus:ring-red-100"
                  placeholder="Son B"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-2 bg-slate-50 rounded border border-slate-100">
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Yig'indi (+)</span>
                  <span className="text-sm font-bold">{calcResults.sum}</span>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-100">
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Ayirma (-)</span>
                  <span className="text-sm font-bold">{calcResults.diff}</span>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-100">
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Ko'paytma (*)</span>
                  <span className="text-sm font-bold">{calcResults.prod}</span>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-100">
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Bo'linma (/)</span>
                  <span className="text-sm font-bold">{calcResults.div}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer info */}
        <footer className="text-center pt-12 text-slate-400 text-sm">
          <p>© 2026 React Hooks Tutorial Project</p>
          <p className="text-xs">Natijalarni tekshirish uchun Brauzer Konsolini oching (F12)</p>
        </footer>

      </div>
    </div>
  );
}
