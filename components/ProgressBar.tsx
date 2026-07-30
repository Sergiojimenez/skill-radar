'use client';

interface ProgressBarProps {
  progress: number;
}

export default function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className="w-full h-2 bg-[var(--border)] rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-[#00A8E8] to-[#A855F7] transition-all duration-300 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
