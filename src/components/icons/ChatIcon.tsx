export const ChatIcon: React.FC<{ className?: string; animated?: boolean }> = ({ 
  className = "h-6 w-6",
  animated = false 
}) => {
  return (
    <svg
      className={`${className} ${animated ? 'animate-pulse' : ''}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="chatGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <path 
        d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
        fill="url(#chatGradient)"
        fillOpacity="0.2"
      />
      <circle cx="9" cy="10" r="1" fill="url(#chatGradient)" />
      <circle cx="12" cy="10" r="1" fill="url(#chatGradient)" />
      <circle cx="15" cy="10" r="1" fill="url(#chatGradient)" />
    </svg>
  );
};
