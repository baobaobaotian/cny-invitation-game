import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PixelText } from './PixelText';

interface SystemAccessProps {
  onSubmit: (employeeId: string) => void;
  onCancel?: () => void;
}

export const SystemAccess = ({ onSubmit, onCancel }: SystemAccessProps) => {
  const [employeeId, setEmployeeId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // 从本地存储读取已保存的工号
  useEffect(() => {
    const savedEmployeeId = localStorage.getItem('employeeId');
    if (savedEmployeeId) {
      setEmployeeId(savedEmployeeId);
    }
  }, []);

  const handleSubmit = () => {
    if (employeeId.trim()) {
      setIsSubmitting(true);
      
      // 模拟提交延迟，增强交互感
      setTimeout(() => {
        // 保存工号到本地存储
        localStorage.setItem('employeeId', employeeId);
        onSubmit(employeeId);
        setIsSubmitting(false);
      }, 800);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  // 闪烁动画变体
  const pulseVariants = {
    animate: {
      opacity: [0.8, 1, 0.8],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  // 打字机效果的点
  const dotVariants = {
    animate: {
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 1,
        repeat: Infinity,
        repeatType: "reverse" as const,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.div 
      className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="w-[85%] max-w-sm border-2 border-green-400 p-8 rounded-md relative overflow-hidden"
        style={{
          boxShadow: "0 0 20px rgba(74, 222, 128, 0.5)",
        }}
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ 
          delay: 0.1,
          duration: 0.5,
          type: "spring",
          stiffness: 300,
          damping: 20
        }}
      >
        {/* 背景装饰 */}
        <div className="absolute -top-4 -right-4 w-16 h-16 bg-green-400 bg-opacity-10 rounded-full blur-xl"></div>
        <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-400 bg-opacity-10 rounded-full blur-xl"></div>
        
        {/* 标题 */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <PixelText 
            text="系统访问" 
            size={24} 
            color="text-green-400"
            className="tracking-wider"
          />
        </motion.div>
        
        {/* 输入标签 */}
        <motion.div 
          className="mb-2 text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <PixelText text="工号" size={14} color="text-gray-400" />
        </motion.div>
        
        {/* 输入框 */}
        <motion.div 
          className="mb-8 relative"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div 
            className="w-full h-12 px-4 py-2 bg-black bg-opacity-50 border border-gray-700 rounded flex items-center justify-between"
            style={{ boxShadow: "inset 0 0 5px rgba(74, 222, 128, 0.3)" }}
          >
            <input
              type="text"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="请输入..."
              className="bg-transparent w-full text-green-400 outline-none font-mono"
              autoFocus
              maxLength={10}
            />
            <span className="text-green-400 font-mono">
              {employeeId ? employeeId : '****'}
            </span>
          </div>
        </motion.div>
        
        {/* 确认按钮 */}
        <motion.button
          onClick={handleSubmit}
          disabled={isSubmitting || !employeeId.trim()}
          className={`w-full h-12 bg-black border border-green-400 rounded-md flex items-center justify-center text-green-400 font-mono ${
            isSubmitting || !employeeId.trim() ? 'opacity-70' : 'hover:bg-green-900 hover:bg-opacity-20'
          }`}
          style={{
            boxShadow: employeeId.trim() ? "0 0 10px rgba(74, 222, 128, 0.5)" : "none"
          }}
          whileHover={employeeId.trim() ? { scale: 1.02 } : {}}
          whileTap={employeeId.trim() ? { scale: 0.98 } : {}}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          {isSubmitting ? (
            <motion.span
              variants={dotVariants}
              animate="animate"
              className="flex space-x-1"
            >
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </motion.span>
          ) : (
            <PixelText text="确认" size={18} color="text-green-400" />
          )}
        </motion.button>
        
        {/* 闪烁装饰线 */}
        <motion.div 
          className="absolute bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-green-400 to-transparent"
          variants={pulseVariants}
          animate="animate"
        />
      </motion.div>
      
      {/* 取消按钮（可选） */}
      {onCancel && (
        <motion.button
          onClick={onCancel}
          className="absolute top-6 right-6 text-gray-500 hover:text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <i className="fa-solid fa-times text-xl"></i>
        </motion.button>
      )}
    </motion.div>
  );
};