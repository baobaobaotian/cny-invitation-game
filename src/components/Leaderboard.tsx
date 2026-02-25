import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PixelText } from './PixelText';

// 排行榜条目类型
interface LeaderboardItem {
  id: string;
  rank: number;
  name: string;
  score: number;
  isCurrentUser?: boolean;
}

interface LeaderboardProps {
  currentScore: number;
  onClose: () => void;
  currentUserEmployeeId?: string;
}

// 预设的排行榜数据
const PRESET_LEADERBOARD_DATA: LeaderboardItem[] = [
  { id: '1', rank: 1, name: 'SYSTEM_ROOT', score: 99420 },
  { id: '2', rank: 2, name: 'PIXEL_GHOST', score: 88200 },
  { id: '3', rank: 3, name: 'VOID_HUNTER', score: 75640 },
  { id: '4', rank: 4, name: 'NULL_POINTER', score: 62110 },
  { id: '5', rank: 5, name: 'CYBER_SAGE', score: 59300 },
  { id: '6', rank: 6, name: 'DATA_DRIFT', score: 51000 },
];

export const Leaderboard = ({ currentScore, onClose, currentUserEmployeeId = '00000' }: LeaderboardProps) => {
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardItem[]>([]);
  
  // 加载排行榜数据
  useEffect(() => {
    // 尝试从本地存储加载排行榜数据
    const savedData = localStorage.getItem('leaderboard');
    let data: LeaderboardItem[];
    
    if (savedData) {
      data = JSON.parse(savedData);
    } else {
      // 如果没有保存的数据，使用预设数据
      data = [...PRESET_LEADERBOARD_DATA];
    }
    
    // 添加当前用户到排行榜
    const currentUser: LeaderboardItem = {
      id: 'current-user',
      rank: 99,
      name: '我',
      score: currentScore,
      isCurrentUser: true
    };
    
    // 将当前用户添加到数据中并排序
    const updatedData = [...data, currentUser]
      .sort((a, b) => b.score - a.score)
      .map((item, index) => ({
        ...item,
        rank: index + 1
      }))
      .slice(0, 10); // 只显示前10名
    
    setLeaderboardData(updatedData);
    
    // 保存更新后的排行榜到本地存储（不包含当前用户，因为每次都会重新计算）
    const dataToSave = [...PRESET_LEADERBOARD_DATA];
    if (currentScore > 0) {
      // 检查当前分数是否能进入排行榜前10
      const lowestScoreInTop10 = dataToSave[dataToSave.length - 1]?.score || 0;
      if (currentScore > lowestScoreInTop10) {
        // 添加当前分数到排行榜
        dataToSave.push({
          id: Date.now().toString(),
          rank: 0,
          name: `USER_${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
          score: currentScore
        });
        
        // 排序并只保留前10名
        dataToSave.sort((a, b) => b.score - a.score);
        dataToSave.splice(10);
        
        // 重新分配排名
        dataToSave.forEach((item, index) => {
          item.rank = index + 1;
        });
        
        localStorage.setItem('leaderboard', JSON.stringify(dataToSave));
      }
    }
  }, [currentScore]);
  
  // 获取排名对应的颜色
  const getRankColor = (rank: number): string => {
    if (rank === 1) return 'text-green-400';
    if (rank === 2) return 'text-blue-400';
    if (rank === 3) return 'text-purple-400';
    return 'text-green-400';
  };
  
  // 获取排名对应的边框颜色
  const getRankBorderColor = (rank: number): string => {
    if (rank === 1) return 'border-green-400';
    if (rank === 2) return 'border-blue-400';
    if (rank === 3) return 'border-purple-400';
    return 'border-gray-700';
  };
  
  // 格式化分数，添加千位分隔符
  const formatScore = (score: number): string => {
    return score.toString().padStart(5, '0').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };
  
  return (
    <motion.div 
      className="fixed inset-0 bg-black bg-opacity-95 flex flex-col items-center justify-between z-50 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* 标题区域 */}
      <motion.div 
        className="w-full max-w-md text-center mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="text-white text-xs mb-2 opacity-70 font-mono">《/码上安全_》</div>
        <div className="text-gray-400 text-xs mb-4 opacity-70 font-mono">security design dept</div>
        <PixelText 
          text="顶级特工榜" 
          size={24} 
          color="text-green-400"
          className="tracking-wider"
        />
      </motion.div>
      
      {/* 排行榜内容区域 */}
      <motion.div 
        className="w-full max-w-md flex-1 overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{ 
          scrollbarWidth: 'thin',
          scrollbarColor: '#4ade80 #1f2937'
        }}
      >
        <div className="space-y-2 pb-4">
          <AnimatePresence>
            {leaderboardData.map((item, index) => (
              <motion.div
                key={item.id}
                className={`flex items-center justify-between p-3 border-l-2 ${
                  item.isCurrentUser 
                    ? 'bg-green-900 bg-opacity-20 border-green-400' 
                    : getRankBorderColor(item.rank)
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: 0.1 * index }}
              >
                <div className="flex items-center">
                  <span className={`w-8 text-right font-mono ${getRankColor(item.rank)}`}>
                    {item.isCurrentUser ? '99+' : item.rank.toString().padStart(2, '0')}
                  </span>
                  <span className={`ml-4 font-mono ${item.isCurrentUser ? 'text-green-400' : 'text-white'}`}>
                    {item.name}
                  </span>
                </div>
                <span className={`font-mono ${item.isCurrentUser ? 'text-green-400' : 'text-white'}`}>
                  {formatScore(item.score)}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {/* 当前用户特殊显示（如果不在前10名） */}
          {!leaderboardData.some(item => item.isCurrentUser) && (
            <motion.div
              className="flex items-center justify-between p-3 border-l-2 bg-green-900 bg-opacity-20 border-green-400 mt-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
            >
              <div className="flex items-center">
                <span className="w-8 text-right font-mono text-green-400">99+</span>
                <span className="ml-4 font-mono text-green-400">我</span>
              </div>
              <span className="font-mono text-green-400">{formatScore(currentScore)}</span>
            </motion.div>
          )}
        </div>
      </motion.div>
      
      {/* 返回按钮 */}
      <motion.button
        onClick={onClose}
        className="w-full max-w-md h-12 bg-black border border-gray-700 rounded-md flex items-center justify-center text-white font-mono mt-6"
        whileHover={{ scale: 1.02, borderColor: '#4ade80' }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <PixelText text="< 返回" size={18} color="text-white" />
      </motion.button>
      
      {/* 底部装饰 */}
      <motion.div 
        className="w-full max-w-md flex justify-between items-end mt-4 opacity-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 0.8 }}
      >
        <div className="text-blue-400 font-mono text-xs rotate-[-15deg]">design</div>
        <div className="text-white font-mono text-xs">AI</div>
        <div className="text-green-400 font-mono text-xs">2026</div>
      </motion.div>
    </motion.div>
  );
};