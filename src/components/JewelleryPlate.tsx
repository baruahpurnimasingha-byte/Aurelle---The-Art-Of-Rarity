import React, { useMemo } from 'react';
import type { CollectionCategory } from '../data/collections';
import type { GemstoneCutStyle } from '../data/gemstones';
import type { MetalFinish } from '../data/archive';

interface JewelleryPlateProps {
  id: string;
  category: CollectionCategory;
  gemstone: string;
  secondaryStone?: string;
  metal: MetalFinish;
  cut: GemstoneCutStyle;
  variant: number;
  tone?: 'dark' | 'light';
  className?: string;
}

const GEM_PALETTES: Record<string, [string, string, string]> = {
  Diamond: ['#F5F7FA', '#CBD5E1', '#64748B'],
  Emerald: ['#34D399', '#15803D', '#063B23'],
  Sapphire: ['#60A5FA', '#1E40AF', '#0B1742'],
  Ruby: ['#FB7185', '#9F1239', '#450719'],
  Pearl: ['#FAF6EE', '#DDD2C2', '#9C8F7F'],
  Opal: ['#CFFAFE', '#A5B4FC', '#FBCFE8'],
  Amethyst: ['#C084FC', '#6B21A8', '#2E104D'],
  Aquamarine: ['#A5F3FC', '#0E7490', '#083344'],
  Tanzanite: ['#818CF8', '#3730A3', '#1E1B4B'],
  Tourmaline: ['#F9A8D4', '#9D174D', '#4A0C26'],
};

const METAL_PALETTES: Record<MetalFinish, [string, string, string]> = {
  Platinum: ['#F1F5F9', '#94A3B8', '#475569'],
  'White Gold': ['#F8FAFC', '#B0B9C6', '#586170'],
  'Yellow Gold': ['#F6DFAA', '#C79F52', '#70521B'],
  'Champagne Gold': ['#EFE1C3', '#C7A972', '#6E5835'],
  'Rose Gold': ['#F2D0C4', '#C48A78', '#6B4236'],
  'Brushed Gold': ['#E5CA8E', '#B08941', '#5E441A'],
  'Blackened Gold': ['#6E6A65', '#3B3835', '#171513'],
};

function renderGemShape(
  cut: GemstoneCutStyle,
  cx: number,
  cy: number,
  r: number,
  fill: string,
  stroke: string,
  accent: string
) {
  switch (cut) {
    case 'pear':
      return (
        <g>
          <path
            d={`M ${cx} ${cy - r * 1.25} C ${cx + r * 0.55} ${cy - r * 0.45}, ${cx + r * 0.9} ${cy + r * 0.15}, ${cx + r * 0.85} ${cy + r * 0.48} A ${r * 0.85} ${r * 0.85} 0 0 1 ${cx - r * 0.85} ${cy + r * 0.48} C ${cx - r * 0.9} ${cy + r * 0.15}, ${cx - r * 0.55} ${cy - r * 0.45}, ${cx} ${cy - r * 1.25} Z`}
            fill={fill}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <path
            d={`M ${cx} ${cy - r * 0.82} L ${cx + r * 0.42} ${cy + r * 0.35} L ${cx} ${cy + r * 0.78} L ${cx - r * 0.42} ${cy + r * 0.35} Z`}
            fill={accent}
            opacity="0.32"
          />
          <line x1={cx} y1={cy - r * 1.25} x2={cx} y2={cy - r * 0.82} stroke="#fff" strokeOpacity="0.6" strokeWidth="0.7" />
          <line x1={cx} y1={cy + r * 0.78} x2={cx} y2={cy + r * 1.15} stroke="#fff" strokeOpacity="0.45" strokeWidth="0.7" />
        </g>
      );
    case 'octagonal':
    case 'asscher': {
      const w = cut === 'asscher' ? r * 0.88 : r * 0.82;
      const h = cut === 'asscher' ? r * 0.88 : r * 1.14;
      const ch = r * 0.28;
      const outer = `M ${cx - w + ch} ${cy - h} L ${cx + w - ch} ${cy - h} L ${cx + w} ${cy - h + ch} L ${cx + w} ${cy + h - ch} L ${cx + w - ch} ${cy + h} L ${cx - w + ch} ${cy + h} L ${cx - w} ${cy + h - ch} L ${cx - w} ${cy - h + ch} Z`;
      const inner = `M ${cx - w * 0.52} ${cy - h * 0.58} L ${cx + w * 0.52} ${cy - h * 0.58} L ${cx + w * 0.62} ${cy - h * 0.42} L ${cx + w * 0.62} ${cy + h * 0.42} L ${cx + w * 0.52} ${cy + h * 0.58} L ${cx - w * 0.52} ${cy + h * 0.58} L ${cx - w * 0.62} ${cy + h * 0.42} L ${cx - w * 0.62} ${cy - h * 0.42} Z`;
      return (
        <g>
          <path d={outer} fill={fill} stroke={stroke} strokeWidth="1.2" />
          <path d={inner} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="0.8" />
          <path d={inner} fill={accent} opacity="0.28" />
          <line x1={cx - w} y1={cy - h + ch} x2={cx - w * 0.62} y2={cy - h * 0.42} stroke="#fff" strokeOpacity="0.45" strokeWidth="0.7" />
          <line x1={cx + w} y1={cy - h + ch} x2={cx + w * 0.62} y2={cy - h * 0.42} stroke="#fff" strokeOpacity="0.45" strokeWidth="0.7" />
          <line x1={cx + w} y1={cy + h - ch} x2={cx + w * 0.62} y2={cy + h * 0.42} stroke="#fff" strokeOpacity="0.4" strokeWidth="0.7" />
          <line x1={cx - w} y1={cy + h - ch} x2={cx - w * 0.62} y2={cy + h * 0.42} stroke="#fff" strokeOpacity="0.4" strokeWidth="0.7" />
        </g>
      );
    }
    case 'cushion': {
      const s = r * 0.9;
      return (
        <g>
          <rect
            x={cx - s}
            y={cy - s * 0.94}
            width={s * 2}
            height={s * 1.88}
            rx={r * 0.46}
            fill={fill}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <rect
            x={cx - s * 0.56}
            y={cy - s * 0.54}
            width={s * 1.12}
            height={s * 1.08}
            rx={r * 0.24}
            fill={accent}
            opacity="0.34"
            stroke="#fff"
            strokeOpacity="0.5"
            strokeWidth="0.75"
          />
          <line x1={cx - s * 0.85} y1={cy} x2={cx + s * 0.85} y2={cy} stroke="#fff" strokeOpacity="0.24" strokeWidth="0.6" />
          <line x1={cx} y1={cy - s * 0.82} x2={cx} y2={cy + s * 0.82} stroke="#fff" strokeOpacity="0.24" strokeWidth="0.6" />
        </g>
      );
    }
    case 'trillion': {
      const pts = `${cx},${cy - r * 1.1} ${cx + r * 1.05},${cy + r * 0.72} ${cx - r * 1.05},${cy + r * 0.72}`;
      const innerPts = `${cx},${cy - r * 0.55} ${cx + r * 0.52},${cy + r * 0.36} ${cx - r * 0.52},${cy + r * 0.36}`;
      return (
        <g>
          <polygon points={pts} fill={fill} stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points={innerPts} fill={accent} opacity="0.35" stroke="#fff" strokeOpacity="0.5" strokeWidth="0.75" />
          <line x1={cx} y1={cy - r * 1.1} x2={cx} y2={cy - r * 0.55} stroke="#fff" strokeOpacity="0.5" strokeWidth="0.7" />
          <line x1={cx + r * 1.05} y1={cy + r * 0.72} x2={cx + r * 0.52} y2={cy + r * 0.36} stroke="#fff" strokeOpacity="0.45" strokeWidth="0.7" />
          <line x1={cx - r * 1.05} y1={cy + r * 0.72} x2={cx - r * 0.52} y2={cy + r * 0.36} stroke="#fff" strokeOpacity="0.45" strokeWidth="0.7" />
        </g>
      );
    }
    case 'marquise':
      return (
        <g>
          <path
            d={`M ${cx} ${cy - r * 1.32} Q ${cx + r * 0.92} ${cy} ${cx} ${cy + r * 1.32} Q ${cx - r * 0.92} ${cy} ${cx} ${cy - r * 1.32} Z`}
            fill={fill}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <path
            d={`M ${cx} ${cy - r * 0.76} Q ${cx + r * 0.44} ${cy} ${cx} ${cy + r * 0.76} Q ${cx - r * 0.44} ${cy} ${cx} ${cy - r * 0.76} Z`}
            fill={accent}
            opacity="0.35"
            stroke="#fff"
            strokeOpacity="0.55"
            strokeWidth="0.7"
          />
          <line x1={cx} y1={cy - r * 1.32} x2={cx} y2={cy + r * 1.32} stroke="#fff" strokeOpacity="0.3" strokeWidth="0.6" />
        </g>
      );
    case 'oval':
      return (
        <g>
          <ellipse cx={cx} cy={cy} rx={r * 0.78} ry={r * 1.1} fill={fill} stroke={stroke} strokeWidth="1.2" />
          <ellipse
            cx={cx}
            cy={cy}
            rx={r * 0.44}
            ry={r * 0.68}
            fill={accent}
            opacity="0.35"
            stroke="#fff"
            strokeOpacity="0.55"
            strokeWidth="0.7"
          />
          <line x1={cx - r * 0.72} y1={cy} x2={cx + r * 0.72} y2={cy} stroke="#fff" strokeOpacity="0.24" strokeWidth="0.6" />
        </g>
      );
    case 'sphere':
    case 'cabochon':
      return (
        <g>
          <ellipse
            cx={cx}
            cy={cy}
            rx={cut === 'sphere' ? r * 0.92 : r * 0.86}
            ry={cut === 'sphere' ? r * 0.92 : r * 1.04}
            fill={fill}
            stroke={stroke}
            strokeWidth="1.1"
          />
          <ellipse
            cx={cx - r * 0.28}
            cy={cy - r * 0.3}
            rx={r * 0.28}
            ry={r * 0.16}
            transform={`rotate(-32 ${cx - r * 0.28} ${cy - r * 0.3})`}
            fill="#FFFFFF"
            opacity="0.65"
          />
          <circle cx={cx + r * 0.24} cy={cy + r * 0.28} r={r * 0.1} fill="#FFFFFF" opacity="0.22" />
        </g>
      );
    case 'brilliant':
    default: {
      const oct = Array.from({ length: 8 })
        .map((_, idx) => {
          const a = (idx * Math.PI) / 4 + Math.PI / 8;
          return `${cx + Math.cos(a) * r * 0.62},${cy + Math.sin(a) * r * 0.62}`;
        })
        .join(' ');
      return (
        <g>
          <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="1.2" />
          <polygon points={oct} fill={accent} opacity="0.32" stroke="#fff" strokeOpacity="0.62" strokeWidth="0.7" />
          {Array.from({ length: 8 }).map((_, idx) => {
            const a = (idx * Math.PI) / 4 + Math.PI / 8;
            return (
              <line
                key={idx}
                x1={cx + Math.cos(a) * r * 0.62}
                y1={cy + Math.sin(a) * r * 0.62}
                x2={cx + Math.cos(a) * r}
                y2={cy + Math.sin(a) * r}
                stroke="#fff"
                strokeOpacity="0.48"
                strokeWidth="0.7"
              />
            );
          })}
        </g>
      );
    }
  }
}

/**
 * Bespoke museum archival lithograph renderer for conceptual jewellery entries.
 * Generates unique geometric plates keyed to each object's category, cut, metal,
 * gemstone palette, and variant index.
 */
export const JewelleryPlate: React.FC<JewelleryPlateProps> = ({
  id,
  category,
  gemstone,
  secondaryStone,
  metal,
  cut,
  variant,
  tone = 'dark',
  className = '',
}) => {
  const safeUid = useMemo(() => id.replace(/[^a-zA-Z0-9]/g, ''), [id]);
  const [gLight, gMid, gDeep] = GEM_PALETTES[gemstone] ?? GEM_PALETTES.Diamond;
  const [, sMid] = secondaryStone
    ? GEM_PALETTES[secondaryStone] ?? GEM_PALETTES.Diamond
    : [gLight, '#E5E7EB', gDeep];
  const [mLight, mMid, mDark] = METAL_PALETTES[metal] ?? METAL_PALETTES.Platinum;

  const isLight = tone === 'light';
  const bgBase = isLight ? '#EFEAE1' : '#12100E';
  const bgRadial = isLight ? '#FAF7F1' : '#241F1B';
  const ruleStroke = isLight ? 'rgba(26,23,20,0.12)' : 'rgba(244,239,230,0.12)';
  const captionFill = isLight ? '#6B6257' : '#8A8175';

  // Deterministic subtle rotation/variation from variant index
  const tilt = ((variant * 17) % 14) - 7;
  const accentCount = 6 + (variant % 5) * 2;
  const gemGradId = `gem-${safeUid}`;
  const metGradId = `met-${safeUid}`;
  const bgGradId = `bg-${safeUid}`;
  const stoneFill = `url(#${gemGradId})`;
  const metalFill = `url(#${metGradId})`;

  const renderSilhouette = () => {
    switch (category) {
      case 'Rings':
        return (
          <g transform={`rotate(${tilt * 0.6} 160 175)`}>
            <ellipse
              cx="160"
              cy="198"
              rx="66"
              ry="34"
              fill="none"
              stroke={metalFill}
              strokeWidth={10 + (variant % 4)}
            />
            <ellipse
              cx="160"
              cy="194"
              rx="62"
              ry="29"
              fill="none"
              stroke={mDark}
              strokeWidth="1.2"
              opacity="0.5"
            />
            {/* Sculpted shoulders */}
            <path
              d="M 108 176 Q 134 156 146 142 M 212 176 Q 186 156 174 142"
              fill="none"
              stroke={metalFill}
              strokeWidth="5"
              strokeLinecap="round"
            />
            {renderGemShape(cut, 160, 128, 30, stoneFill, mLight, gLight)}
            {/* Subtle prongs */}
            {[
              [142, 108],
              [178, 108],
              [142, 148],
              [178, 148],
            ].map(([px, py], i) => (
              <circle key={i} cx={px} cy={py} r="2.6" fill={mLight} stroke={mDark} strokeWidth="0.6" />
            ))}
          </g>
        );
      case 'Necklaces':
        return (
          <g>
            <path
              d="M 66 72 C 62 195, 258 195, 254 72"
              fill="none"
              stroke={metalFill}
              strokeWidth="3.5"
            />
            <path
              d="M 74 72 C 72 184, 248 184, 246 72"
              fill="none"
              stroke={mLight}
              strokeWidth="1"
              strokeDasharray={variant % 2 === 0 ? '4 5' : '1 4'}
            />
            {Array.from({ length: 7 }).map((_, idx) => {
              const t = (idx + 1) / 8;
              const angle = Math.PI * (0.14 + t * 0.72);
              const px = 160 - Math.cos(angle) * 86;
              const py = 92 + Math.sin(angle) * 74;
              return (
                <circle
                  key={idx}
                  cx={px}
                  cy={py}
                  r={idx === 3 ? 5 : 3.4}
                  fill={idx % 2 === 0 ? sMid : gLight}
                  stroke={mDark}
                  strokeWidth="0.5"
                />
              );
            })}
            <g transform="translate(0 10)">
              <rect x="148" y="156" width="24" height="12" fill="none" stroke={metalFill} strokeWidth="1.6" />
              {renderGemShape(cut, 160, 198, 28, stoneFill, mLight, gLight)}
            </g>
          </g>
        );
      case 'Earrings':
        return (
          <g>
            {[114, 206].map((cx, i) => (
              <g key={i}>
                <line x1={cx} y1="68" x2={cx} y2="112" stroke={metalFill} strokeWidth="1.8" />
                <circle cx={cx} cy="80" r="8" fill={secondaryStone ? sMid : stoneFill} stroke={mLight} strokeWidth="1.2" />
                <circle cx={cx} cy="116" r="5" fill={metalFill} />
                <line x1={cx} y1="121" x2={cx} y2="152" stroke={metalFill} strokeWidth="1.5" />
                <ellipse
                  cx={cx}
                  cy="182"
                  rx="26"
                  ry="38"
                  fill="none"
                  stroke={metalFill}
                  strokeWidth="1.2"
                  opacity="0.55"
                />
                {renderGemShape(cut, cx, 184, 20, stoneFill, mLight, gLight)}
              </g>
            ))}
          </g>
        );
      case 'Bracelets':
        return (
          <g transform={`rotate(${tilt * 1.1} 160 164)`}>
            <ellipse
              cx="160"
              cy="164"
              rx="86"
              ry="48"
              fill="none"
              stroke={metalFill}
              strokeWidth="4.2"
            />
            {Array.from({ length: accentCount + 4 }).map((_, idx) => {
              const a = (idx / (accentCount + 4)) * Math.PI * 2;
              const px = 160 + Math.cos(a) * 86;
              const py = 164 + Math.sin(a) * 48;
              return idx % 3 === 0 ? (
                <g key={idx}>{renderGemShape(cut, px, py, 9, stoneFill, mLight, gLight)}</g>
              ) : (
                <circle key={idx} cx={px} cy={py} r="4.5" fill={sMid} stroke={mDark} strokeWidth="0.6" />
              );
            })}
          </g>
        );
      case 'Pendants':
        return (
          <g>
            <line x1="160" y1="36" x2="160" y2="128" stroke={metalFill} strokeWidth="1.5" />
            <circle cx="160" cy="118" r="10" fill="none" stroke={metalFill} strokeWidth="2.2" />
            <path
              d="M 160 128 L 198 176 L 160 226 L 122 176 Z"
              fill="none"
              stroke={metalFill}
              strokeWidth="1.2"
              opacity="0.65"
            />
            {renderGemShape(cut, 160, 176, 32, stoneFill, mLight, gLight)}
          </g>
        );
      case 'Brooches':
        return (
          <g transform={`rotate(${tilt} 160 164)`}>
            {Array.from({ length: accentCount }).map((_, idx) => {
              const a = (idx / accentCount) * Math.PI * 2;
              const len = idx % 2 === 0 ? 78 : 54;
              return (
                <g key={idx}>
                  <line
                    x1="160"
                    y1="164"
                    x2={160 + Math.cos(a) * len}
                    y2={164 + Math.sin(a) * len}
                    stroke={metalFill}
                    strokeWidth={idx % 2 === 0 ? '3.5' : '1.6'}
                    strokeLinecap="round"
                  />
                  <circle
                    cx={160 + Math.cos(a) * (len - 10)}
                    cy={164 + Math.sin(a) * (len - 10)}
                    r={idx % 2 === 0 ? 4.2 : 2.6}
                    fill={idx % 2 === 0 ? gLight : sMid}
                  />
                </g>
              );
            })}
            {renderGemShape(cut, 160, 164, 28, stoneFill, mLight, gLight)}
          </g>
        );
      case 'Tiaras':
        return (
          <g>
            <path
              d="M 46 212 Q 160 162 274 212"
              fill="none"
              stroke={metalFill}
              strokeWidth="4"
            />
            <path
              d="M 56 202 Q 108 118 160 190 Q 212 118 264 202"
              fill="none"
              stroke={metalFill}
              strokeWidth="2.4"
            />
            <path
              d="M 92 184 Q 160 72 228 184"
              fill="none"
              stroke={mLight}
              strokeWidth="1.4"
            />
            {[
              [84, 186, 9],
              [122, 162, 11],
              [198, 162, 11],
              [236, 186, 9],
            ].map(([px, py, pr], idx) => (
              <circle key={idx} cx={px} cy={py} r={pr * 0.65} fill={sMid} stroke={mLight} strokeWidth="1" />
            ))}
            {renderGemShape(cut, 160, 134, 22, stoneFill, mLight, gLight)}
          </g>
        );
      case 'Cuffs':
        return (
          <g>
            <path
              d="M 80 120 A 86 58 0 1 0 240 120"
              fill="none"
              stroke={metalFill}
              strokeWidth="24"
              strokeLinecap="round"
            />
            <path
              d="M 80 120 A 86 58 0 1 0 240 120"
              fill="none"
              stroke={mDark}
              strokeWidth="1.2"
              opacity="0.45"
            />
            <path
              d="M 96 112 A 70 46 0 1 0 224 112"
              fill="none"
              stroke={mLight}
              strokeWidth="1"
              opacity="0.5"
            />
            {renderGemShape(cut, 160, 212, 24, stoneFill, mLight, gLight)}
            <circle cx="118" cy="196" r="7" fill={sMid} stroke={mLight} strokeWidth="1" />
            <circle cx="202" cy="196" r="7" fill={sMid} stroke={mLight} strokeWidth="1" />
          </g>
        );
      case 'Anklets':
        return (
          <g transform={`rotate(${-4 + (variant % 8)} 160 164)`}>
            <ellipse
              cx="160"
              cy="158"
              rx="92"
              ry="34"
              fill="none"
              stroke={metalFill}
              strokeWidth="1.8"
            />
            <ellipse
              cx="160"
              cy="168"
              rx="88"
              ry="30"
              fill="none"
              stroke={mLight}
              strokeWidth="1"
              strokeDasharray="3 4"
            />
            {[-64, -32, 0, 32, 64].map((dx, idx) => (
              <g key={idx}>
                <line x1={160 + dx} y1={186 + (idx === 2 ? 12 : 4)} x2={160 + dx} y2={206 + (idx === 2 ? 14 : 6)} stroke={metalFill} strokeWidth="1.1" />
                {idx === 2 ? (
                  renderGemShape(cut, 160, 224, 14, stoneFill, mLight, gLight)
                ) : (
                  <circle cx={160 + dx} cy={212} r="4.8" fill={idx % 2 === 0 ? gLight : sMid} stroke={mDark} strokeWidth="0.5" />
                )}
              </g>
            ))}
          </g>
        );
      case 'Jewellery Sets':
      default:
        return (
          <g>
            {/* Collar */}
            <path d="M 88 86 C 90 156, 230 156, 232 86" fill="none" stroke={metalFill} strokeWidth="2.8" />
            {renderGemShape(cut, 160, 148, 22, stoneFill, mLight, gLight)}
            {/* Paired drops */}
            <line x1="88" y1="168" x2="88" y2="196" stroke={metalFill} strokeWidth="1.4" />
            <line x1="232" y1="168" x2="232" y2="196" stroke={metalFill} strokeWidth="1.4" />
            {renderGemShape(cut, 88, 212, 13, stoneFill, mLight, gLight)}
            {renderGemShape(cut, 232, 212, 13, stoneFill, mLight, gLight)}
            {/* Ring study */}
            <ellipse cx="160" cy="232" rx="28" ry="12" fill="none" stroke={metalFill} strokeWidth="4" />
            <circle cx="160" cy="218" r="7" fill={gMid} stroke={mLight} strokeWidth="1" />
          </g>
        );
    }
  };

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ backgroundColor: bgBase }}
    >
      <svg
        viewBox="0 0 320 320"
        className="w-full h-full block"
        role="img"
        aria-label={`Archival conceptual plate for ${id}: ${category} study in ${gemstone} and ${metal}`}
      >
        <defs>
          <radialGradient id={bgGradId} cx="50%" cy="46%" r="58%">
            <stop offset="0%" stopColor={bgRadial} />
            <stop offset="100%" stopColor={bgBase} />
          </radialGradient>
          <linearGradient id={gemGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gLight} />
            <stop offset="52%" stopColor={gMid} />
            <stop offset="100%" stopColor={gDeep} />
          </linearGradient>
          <linearGradient id={metGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={mLight} />
            <stop offset="50%" stopColor={mMid} />
            <stop offset="100%" stopColor={mDark} />
          </linearGradient>
        </defs>

        <rect width="320" height="320" fill={`url(#${bgGradId})`} />

        {/* Subtle museum drafting frame */}
        <rect x="18" y="18" width="284" height="284" fill="none" stroke={ruleStroke} strokeWidth="0.8" />
        <line x1="18" y1="268" x2="302" y2="268" stroke={ruleStroke} strokeWidth="0.8" />
        <circle
          cx="160"
          cy="160"
          r={88 + (variant % 3) * 10}
          fill="none"
          stroke={ruleStroke}
          strokeWidth="0.6"
          strokeDasharray="2 5"
        />

        {/* Object illustration */}
        {renderSilhouette()}

        {/* Crisp archival plate caption inside drawing */}
        <text
          x="28"
          y="289"
          fill={captionFill}
          fontSize="8.5"
          letterSpacing="1.6"
          fontFamily="IBM Plex Mono, monospace"
        >
          {id}
        </text>
        <text
          x="292"
          y="289"
          textAnchor="end"
          fill={captionFill}
          fontSize="8.5"
          letterSpacing="1.2"
          fontFamily="DM Sans, sans-serif"
        >
          {gemstone.toUpperCase()} · {metal.split(' ')[0].toUpperCase()}
        </text>
      </svg>
    </div>
  );
};
