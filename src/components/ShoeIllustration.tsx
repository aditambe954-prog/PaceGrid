import { ShoePalette, ShoeSilhouette, BrandId } from '../types/footwear';

interface ShoeIllustrationProps {
  silhouette: ShoeSilhouette;
  palette: ShoePalette;
  brandId: BrandId;
  name: string;
  angle?: number; // -15 to +15 for interactive rotation viewer
  className?: string;
}

export function ShoeIllustration({
  silhouette,
  palette,
  brandId,
  name,
  angle = 0,
  className = 'w-full h-full',
}: ShoeIllustrationProps) {
  const isTrail = silhouette === 'trail';
  const isSupershoe = silhouette === 'supershoe';
  const isCourt = silhouette === 'court';
  const isTrainer = silhouette === 'trainer';

  // Adjust midsole height and heel rake based on silhouette
  const midsolePaths: Record<ShoeSilhouette, string> = {
    supershoe: 'M24,132 C70,136 165,134 252,126 C268,124 278,116 276,109 C252,107 195,112 130,113 C75,114 40,104 26,104 C20,104 16,128 24,132 Z',
    runner: 'M24,132 C72,135 168,134 256,129 C271,128 278,120 274,113 C248,112 192,115 130,115 C78,115 44,107 27,108 C21,109 17,128 24,132 Z',
    walker: 'M22,133 C72,137 175,136 258,129 C272,127 278,118 273,110 C246,110 190,112 128,112 C76,112 42,106 26,107 C20,108 16,129 22,133 Z',
    trainer: 'M25,133 C82,134 176,134 258,131 C271,130 276,123 272,117 C246,116 188,118 128,118 C78,118 46,114 28,114 C22,114 19,130 25,133 Z',
    court: 'M26,134 C88,135 180,135 256,133 C269,132 274,126 271,120 C246,120 186,120 126,120 C76,120 44,119 28,119 C23,119 20,132 26,134 Z',
    trail: 'M22,131 C74,133 172,133 256,129 C270,127 276,118 272,111 C246,111 188,114 128,114 C74,114 42,107 25,108 C19,109 16,127 22,131 Z',
  };

  const upperPaths: Record<ShoeSilhouette, string> = {
    supershoe: 'M28,104 C28,84 42,60 56,56 C70,53 84,72 104,72 C122,72 142,52 156,56 C178,63 212,92 252,101 C268,105 275,107 274,111 C248,109 194,113 130,114 C75,115 41,106 28,104 Z',
    runner: 'M28,108 C27,86 41,58 58,54 C72,51 86,71 106,71 C124,71 142,50 158,55 C180,62 214,93 254,103 C268,107 274,110 272,114 C246,113 192,116 130,116 C78,116 44,108 28,108 Z',
    walker: 'M27,107 C26,84 39,57 57,54 C72,51 87,69 107,69 C125,69 144,51 160,56 C184,64 218,93 256,102 C269,105 274,108 271,111 C245,111 190,113 128,113 C76,113 42,107 27,107 Z',
    trainer: 'M28,114 C27,91 39,61 56,55 C70,51 86,70 107,70 C126,70 144,53 160,58 C184,66 218,96 256,106 C269,110 273,113 271,118 C245,117 188,119 128,119 C78,119 46,115 28,114 Z',
    court: 'M28,119 C27,98 38,67 54,60 C68,55 84,73 106,73 C126,73 144,58 159,63 C184,71 218,99 256,108 C268,111 272,115 270,121 C246,121 186,121 126,121 C76,121 44,120 28,119 Z',
    trail: 'M25,108 C23,81 36,47 55,44 C72,41 88,61 109,61 C129,61 146,45 164,51 C190,60 220,90 256,100 C269,104 274,108 271,112 C246,112 188,115 128,115 C74,115 42,108 25,108 Z',
  };

  const brandEmblemPath: Record<BrandId, string> = {
    nike: 'M84,96 C106,103 144,97 196,76 C158,95 112,109 82,103 C75,101 77,94 84,96 Z',
    adidas: 'M116,99 L126,75 L134,77 L124,100 Z M131,100 L141,72 L149,74 L139,101 Z M146,101 L156,69 L164,71 L154,102 Z',
    puma: 'M88,97 C118,99 156,88 184,74 C166,90 124,105 88,101 Z',
    reebok: 'M98,94 L166,78 L169,83 L96,99 Z M126,78 L156,101 L149,103 L121,82 Z',
    skechers: 'M108,84 C122,78 134,85 126,93 C118,100 134,103 144,95',
    asics: 'M96,87 C122,82 146,96 172,82 M108,97 C130,78 148,79 162,98',
    campus: 'M102,88 L136,78 L162,95 L130,97 Z',
    redtape: 'M110,82 L152,82 L152,88 L110,88 Z M110,92 L144,92 L144,97 L110,97 Z',
    sparx: 'M98,97 L134,76 L142,84 L168,78 L136,99 Z',
    woodland: 'M106,96 L124,74 L134,86 L146,72 L162,96 Z',
  };

  const scaleX = 1 - Math.abs(angle) * 0.008;
  const skewY = angle * 0.25;

  return (
    <svg
      viewBox="0 0 300 165"
      role="img"
      aria-label={`${name} technical side profile illustration`}
      className={className}
    >
      <defs>
        <linearGradient id={`grad-${brandId}-${silhouette}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.upper} stopOpacity="1" />
          <stop offset="100%" stopColor={palette.upper} stopOpacity="0.82" />
        </linearGradient>
      </defs>

      {/* Ground contact shadow */}
      <ellipse cx="150" cy="144" rx="116" ry="7" fill="rgba(0,0,0,0.28)" />

      <g
        style={{
          transformOrigin: '150px 100px',
          transform: `scaleX(${scaleX}) skewY(${skewY}deg)`,
          transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Outsole & lugs */}
        {isTrail ? (
          <path
            d="M24,132 L32,138 L44,132 L54,138 L66,133 L78,139 L90,133 L104,139 L118,133 L134,139 L148,133 L164,139 L178,133 L194,139 L208,133 L224,138 L238,132 L252,136 L266,129 L254,126 L24,129 Z"
            fill={palette.outsole}
          />
        ) : (
          <path
            d="M24,132 C74,137 174,137 258,131 C269,130 274,126 274,123 L254,127 C174,133 74,133 24,129 Z"
            fill={palette.outsole}
          />
        )}

        {/* Sculpted Midsole */}
        <path d={midsolePaths[silhouette]} fill={palette.midsole} stroke="rgba(0,0,0,0.12)" strokeWidth="1" />

        {/* Supershoe carbon plate stripe or heel cushioning pod */}
        {isSupershoe && (
          <path
            d="M42,118 C105,125 182,124 256,115"
            fill="none"
            stroke={palette.accent}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}
        {!isSupershoe && !isCourt && (
          <rect
            x="40"
            y="115"
            width="42"
            height="9"
            rx="4.5"
            fill={palette.accent}
            opacity="0.88"
          />
        )}

        {/* Upper Chassis */}
        <path
          d={upperPaths[silhouette]}
          fill={`url(#grad-${brandId}-${silhouette})`}
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />

        {/* Collar & tongue lining */}
        <path
          d="M54,55 C68,52 84,70 105,70 C92,77 74,77 56,64 Z"
          fill={palette.accent}
          opacity="0.9"
        />

        {/* Heel clip / stabilizer */}
        {isTrainer && (
          <path
            d="M27,92 C36,92 48,100 50,115 L26,114 Z"
            fill={palette.accent}
            opacity="0.92"
          />
        )}

        {/* Lacing structure */}
        <g stroke={palette.midsole} strokeWidth="2.4" strokeLinecap="round" opacity="0.9">
          <line x1="146" y1="63" x2="159" y2="59" />
          <line x1="158" y1="70" x2="171" y2="66" />
          <line x1="170" y1="77" x2="183" y2="73" />
          <line x1="183" y1="84" x2="195" y2="80" />
        </g>

        {/* Brand motif mark */}
        <path
          d={brandEmblemPath[brandId]}
          fill={brandId === 'asics' || brandId === 'skechers' ? 'none' : palette.accent}
          stroke={brandId === 'asics' || brandId === 'skechers' ? palette.accent : 'none'}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
