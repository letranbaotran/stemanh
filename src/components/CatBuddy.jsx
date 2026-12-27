import React from 'react';

export default function CatBuddy({ message, mood = 'happy', size = 78 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.95rem', flexWrap: 'wrap' }}>
      <div
        className="mascot-float"
        style={{
          width: size,
          height: size,
          borderRadius: '26px',
          background: 'linear-gradient(135deg, #fffbeb 0%, #ffedd5 100%)',
          border: '1.5px solid #fed7aa',
          boxShadow: '0 10px 22px -8px rgba(245, 158, 11, 0.28)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          position: 'relative'
        }}
        aria-hidden="true"
      >
        {/* Soft Watercolor Ginger Tabby Kitty (Neko-to-Jiichan vibe) */}
        <svg viewBox="0 0 110 105" width={size * 0.9} height={size * 0.9}>
          {/* Ears */}
          <polygon points="20,44 26,15 45,31" fill="#fbbf24" stroke="#785a46" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="90,44 84,15 65,31" fill="#fbbf24" stroke="#785a46" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="26,38 30,22 40,31" fill="#fecdd3" />
          <polygon points="84,38 80,22 70,31" fill="#fecdd3" />

          {/* Soft Cream-Ginger Head */}
          <ellipse cx="55" cy="58" rx="37" ry="32" fill="#fffbeb" stroke="#785a46" strokeWidth="2.4" />

          {/* Ginger Tabby Forehead & Cheek Stripes */}
          <path d="M55 27 L55 36 M48 29 L50 36 M62 29 L60 36" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M21 56 Q27 55 30 57 M89 56 Q83 55 80 57" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />

          {/* Soft Watercolor Blush */}
          <ellipse cx="30" cy="61" rx="6.5" ry="3.8" fill="#fda4af" opacity="0.55" />
          <ellipse cx="80" cy="61" rx="6.5" ry="3.8" fill="#fda4af" opacity="0.55" />

          {/* Gentle Eyes */}
          {mood === 'celebrate' ? (
            <>
              <path d="M34 52 Q40 46 46 52" fill="none" stroke="#5c4338" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M64 52 Q70 46 76 52" fill="none" stroke="#5c4338" strokeWidth="2.8" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="40" cy="52" r="4.2" fill="#4a3b32" />
              <circle cx="38.5" cy="50.5" r="1.4" fill="#ffffff" />
              <circle cx="70" cy="52" r="4.2" fill="#4a3b32" />
              <circle cx="68.5" cy="50.5" r="1.4" fill="#ffffff" />
            </>
          )}

          {/* Round Glasses when studying */}
          {mood === 'study' && (
            <>
              <circle cx="40" cy="52" r="9.5" fill="rgba(224,242,254,0.22)" stroke="#785a46" strokeWidth="1.9" />
              <circle cx="70" cy="52" r="9.5" fill="rgba(224,242,254,0.22)" stroke="#785a46" strokeWidth="1.9" />
              <line x1="49.5" y1="52" x2="60.5" y2="52" stroke="#785a46" strokeWidth="1.9" />
            </>
          )}

          {/* Tiny Pink Nose & Gentle Mouth */}
          <polygon points="52,58 58,58 55,61.5" fill="#fb7185" />
          <path d="M49 65 Q52 68.5 55 64 Q58 68.5 61 65" fill="none" stroke="#785a46" strokeWidth="2.1" strokeLinecap="round" />

          {/* Delicate Whiskers */}
          <line x1="12" y1="54" x2="24" y2="56" stroke="#a8998c" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="12" y1="62" x2="24" y2="61" stroke="#a8998c" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="98" y1="54" x2="86" y2="56" stroke="#a8998c" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="98" y1="62" x2="86" y2="61" stroke="#a8998c" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>

      {message && (
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.94)',
            border: '1.5px solid #eadbc8',
            borderRadius: '20px 20px 20px 6px',
            padding: '0.68rem 1.1rem',
            fontSize: '0.9rem',
            fontWeight: 700,
            color: '#5c4b41',
            boxShadow: '0 8px 20px -8px rgba(140, 122, 107, 0.2)',
            maxWidth: 520
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}
