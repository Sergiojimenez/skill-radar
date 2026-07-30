'use client';

interface ProgressBarProps {
  progress: number; // 0-1
}

export default function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 transition-all duration-300"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
