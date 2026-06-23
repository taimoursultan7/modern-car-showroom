interface LuxDriveLogoProps {
  variant?: "full" | "icon" | "text";
  className?: string;
  theme?: "light" | "dark";
}

export const LuxDriveLogo: React.FC<LuxDriveLogoProps> = ({ 
  variant = "full", 
  className = "h-10",
  theme = "light" 
}) => {
  const primaryColor = theme === "dark" ? "#0ea5e9" : "#0284c7";
  const secondaryColor = theme === "dark" ? "#6366f1" : "#4f46e5";

  if (variant === "icon") {
    return (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={primaryColor} />
            <stop offset="100%" stopColor={secondaryColor} />
          </linearGradient>
        </defs>
        {/* Outer circle */}
        <circle cx="50" cy="50" r="48" fill="url(#logoGradient)" opacity="0.1" />
        <circle cx="50" cy="50" r="48" stroke="url(#logoGradient)" strokeWidth="2" fill="none" />
        
        {/* Letter L */}
        <path
          d="M35 25 L35 75 L65 75 M35 75 L35 70 M65 75 L65 70"
          stroke="url(#logoGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Accent lines */}
        <path
          d="M42 35 L58 35"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M42 45 L55 45"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.4"
        />
      </svg>
    );
  }

  if (variant === "text") {
    return (
      <svg className={className} viewBox="0 0 300 60" fill="none">
        <defs>
          <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={primaryColor} />
            <stop offset="100%" stopColor={secondaryColor} />
          </linearGradient>
        </defs>
        <text
          x="10"
          y="40"
          fontFamily="Arial, sans-serif"
          fontSize="32"
          fontWeight="bold"
          fill="url(#textGradient)"
        >
          LuxDrive
        </text>
        <text
          x="12"
          y="55"
          fontFamily="Arial, sans-serif"
          fontSize="10"
          fill={theme === "dark" ? "#94a3b8" : "#64748b"}
          letterSpacing="2"
        >
          MOTORS
        </text>
      </svg>
    );
  }

  // Full logo
  return (
    <svg className={className} viewBox="0 0 400 100" fill="none">
      <defs>
        <linearGradient id="fullLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primaryColor} />
          <stop offset="100%" stopColor={secondaryColor} />
        </linearGradient>
      </defs>
      
      {/* Icon part */}
      <circle cx="50" cy="50" r="40" fill="url(#fullLogoGradient)" opacity="0.1" />
      <circle cx="50" cy="50" r="40" stroke="url(#fullLogoGradient)" strokeWidth="2" fill="none" />
      
      <path
        d="M32 28 L32 72 L58 72 M32 72 L32 68 M58 72 L58 68"
        stroke="url(#fullLogoGradient)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      <path
        d="M38 35 L52 35"
        stroke="url(#fullLogoGradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      
      {/* Text part */}
      <text
        x="110"
        y="55"
        fontFamily="Arial, sans-serif"
        fontSize="28"
        fontWeight="bold"
        fill="url(#fullLogoGradient)"
      >
        LuxDrive
      </text>
      <text
        x="112"
        y="72"
        fontFamily="Arial, sans-serif"
        fontSize="9"
        fill={theme === "dark" ? "#94a3b8" : "#64748b"}
        letterSpacing="3"
      >
        PREMIUM MOTORS
      </text>
    </svg>
  );
};
