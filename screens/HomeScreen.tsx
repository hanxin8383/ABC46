
import React, { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { StudyRecord } from '../types';
import { getHistory, resetProgress, getLibraryStats } from '../services/storageService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface HomeScreenProps {
  onStart: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onStart }) => {
  const [history, setHistory] = useState<StudyRecord[]>([]);
  const [stats, setStats] = useState({ total: 0, learned: 0, remaining: 0 });

  useEffect(() => {
    const allRecords = getHistory();
    setHistory(allRecords.slice(-7));
    setStats(getLibraryStats());
  }, []);

  const chartData = history.map((rec, index) => ({
    name: `Day ${index + 1}`,
    score: rec.score,
    passed: rec.isPassed
  }));

  const masteryPercentage = stats.total > 0 ? Math.round((stats.learned / stats.total) * 100) : 0;

  return (
    <div className="flex flex-col h-full p-8 animate-fade-in relative">
      <header className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-sage-700 mb-1">ZenVocab</h1>
        <p className="text-text-main opacity-80 text-sm font-serif">大学英语四六级核心词汇 (CET-4/6)</p>
      </header>

      {/* Dictionary Stats Card */}
      <section className="bg-white rounded-3xl p-6 shadow-sm mb-6 border border-sage-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 h-1 bg-sage-500 transition-all duration-1000" style={{ width: `${masteryPercentage}%` }}></div>
        <div className="flex justify-between items-end mb-2">
           <div>
             <h2 className="text-sm font-bold text-sage-500 uppercase tracking-wider">词库掌握度</h2>
             <p className="text-3xl font-bold text-text-main mt-1">{masteryPercentage}%</p>
           </div>
           <div className="text-right">
             <span className="text-sage-700 font-bold">{stats.learned}</span>
             <span className="text-gray-400"> / {stats.total} 词</span>
           </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          {stats.remaining === 0 ? "词库已学完！" : `剩余 ${stats.remaining} 个核心词汇。`}
        </p>
      </section>

      <section className="bg-white rounded-3xl p-6 shadow-sm mb-8 border border-sage-100 flex-1 flex flex-col">
        <h2 className="text-sm font-bold text-sage-500 uppercase tracking-wider mb-4">学习曲线</h2>
        {history.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-gray-400 italic text-sm">
            暂无记录，开始第一天的学习吧！
          </div>
        ) : (
          <div className="w-full flex-1 min-h-[100px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" hide />
                <YAxis hide domain={[0, 100]} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="score" radius={[4, 4, 4, 4]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.passed ? '#8DA399' : '#D88C8C'} />
                    ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      <div className="flex-none flex flex-col justify-end space-y-3">
        <Button 
          onClick={onStart} 
          className="w-full py-4 text-lg font-serif shadow-lg shadow-sage-300/50"
          disabled={stats.remaining === 0}
        >
          {stats.remaining === 0 ? "复习错题" : "开始今日单词"}
        </Button>
        
        <p className="text-center text-xs text-gray-400 mt-2">
          *测试达到60分及以上视为掌握。
        </p>
        
        <button 
          onClick={() => { resetProgress(); window.location.reload(); }}
          className="text-xs text-gray-300 hover:text-red-400 mt-2"
        >
          重置学习进度
        </button>
      </div>
    </div>
  );
};
