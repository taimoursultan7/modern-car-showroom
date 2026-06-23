export const CheckmarkIcon: React.FC<{ className?: string; animated?: boolean }> = ({ 
  className = "h-6 w-6",
  animated = false 
}) => {
  return (
    <svg
      className={`${className} ${animated ? 'animate-bounce' : ''}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="checkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="url(#checkGradient)" fillOpacity="0.2" />
      <polyline 
        points="9 12 11 14 15 10" 
        stroke="url(#checkGradient)" 
        strokeWidth="2.5"
      />
    </svg>
  );
};
