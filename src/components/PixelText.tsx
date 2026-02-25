import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// 定义像素文字组件的属性
interface PixelTextProps {
  text: string;
  size?: number; // 像素大小
  color?: string; // 像素颜色
  className?: string; // 额外的CSS类
  delay?: number; // 动画延迟
}

// 像素文字组件
export const PixelText = ({ 
  text, 
  size = 2, 
  color = 'white', 
  className = '',
  delay = 0
}: PixelTextProps) => {
  // 为每个字符创建像素效果
  const renderPixelChar = (char: string, index: number) => {
    return (
      <motion.div 
        key={index}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 + delay }}
        className="inline-block mr-[2px]"
      >
        <span className={cn(`text-[${size}px] md:text-[${size+1}px] font-bold`, color, className)}>
          {char}
        </span>
      </motion.div>
    );
  };

  // 渲染特殊样式的文字（如DESIGN）
  if (text.toLowerCase() === 'design') {
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay, type: "spring", stiffness: 200 }}
        className={`bg-blue-500 text-white px-2 py-0.5 -rotate-2 inline-block ${className}`}
      >
        <span className={cn(`text-[${size}px] md:text-[${size+1}px] font-bold`)}>
          {text}
        </span>
      </motion.div>
    );
  }

  // 渲染UP符号
  if (text === 'UP⤴') {
    return (
      <motion.div
        initial={{ y: 5, opacity: 0 }}
        animate={{ 
          y: [5, -2, 5], 
          opacity: 1 
        }}
        transition={{ 
          y: { duration: 2, repeat: Infinity }, 
          opacity: { delay } 
        }}
        className={cn(className)}
      >
        <span className={cn(`text-[${size}px] md:text-[${size+1}px] font-bold text-green-400`)}>
          UP⤴
        </span>
      </motion.div>
    );
  }

  return (
    <div className="inline-block">
      {text.split('').map(renderPixelChar)}
    </div>
  );
};

// 像素方块组件（用于装饰）
export const PixelBlock = ({ 
  size = 'w-2 h-2', 
  color = 'bg-white', 
  delay = 0,
  className = ''
}: { 
  size?: string; 
  color?: string; 
  delay?: number;
  className?: string;
}) => {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay }}
      className={cn(size, color, 'inline-block', className)}
    />
  );
};