import React from 'react';

const ChatbotIcon = () => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      width="32" 
      height="32" 
      aria-label="AI chip" 
      role="img"
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1.8" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M8 2v2M12 2v2M16 2v2M8 20v2M12 20v2M16 20v2M2 8h2M2 12h2M2 16h2M20 8h2M20 12h2M20 16h2"/>
      
      <rect x="5" y="5" width="14" height="14" rx="2"/>

      <text 
        x="12" 
        y="14" 
        textAnchor="middle" 
        fontSize="7.5" 
        fontWeight="700" 
        fill="currentColor" 
        stroke="none"
      >
        AI
      </text>
    </svg>
  );
};

export default ChatbotIcon;