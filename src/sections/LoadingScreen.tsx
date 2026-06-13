import { useEffect, useState } from 'react';
import { useTheme } from '../hooks/useTheme';

const messages = [
  'Shipping something good...',
  'Warning: overqualified...',
  'Just kidding.',
  'Almost there...',
  'Meet Kosi.',
];

const stars = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  width: ((i * 7) % 3) + 1,
  height: ((i * 13) % 3) + 1,
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  opacity: ((i * 17) % 4) * 0.1 + 0.1,
}));

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const { theme } = useTheme();
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMsgIndex((prev) => {
        if (prev < messages.length - 1) return prev + 1;
        clearInterval(msgInterval);
        return prev;
      });
    }, 900);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 90);

    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 400);
    }, 5000);

    return () => {
      clearInterval(msgInterval);
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-100 flex flex-col items-center justify-center transition-opacity duration-400 ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${theme === 'dark' ? 'bg-[#0d0d12]' : 'bg-[#faf9f7]'}`}
    >
      {theme === 'dark' && (
        <div className="absolute inset-0 overflow-hidden">
          {stars.map((star) => (
            <div
              key={star.id}
              className="absolute rounded-full bg-white"
              style={{
                width: star.width + 'px',
                height: star.height + 'px',
                left: star.left + '%',
                top: star.top + '%',
                opacity: star.opacity,
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center">
        <p
          className={`text-2xl font-bold tracking-tight mb-1.5 ${
            theme === 'dark' ? 'text-white' : 'text-[#1a1a1a]'
          }`}
        >
          Kosi.
        </p>
        <p
          className={`text-xs tracking-widest mb-5 min-h-4.5 transition-opacity duration-200 ${
            theme === 'dark' ? 'text-violet-300' : 'text-violet-500'
          }`}
        >
          {messages[msgIndex]}
        </p>
        <div
          className={`w-36 h-0.5 rounded-full overflow-hidden ${
            theme === 'dark' ? 'bg-white/10' : 'bg-purple-100'
          }`}
        >
          <div
            className="h-full rounded-full transition-all duration-100"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #a78bfa, #fda4af)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
