import { useId, type SVGProps } from 'react';

/**
 * Harborlight lighthouse logo: shaded tower, amber lamp and waves on a blue tile.
 * Decorative by default; pass `title` to give it an accessible name.
 * Brand artwork, so it uses fixed brand colors rather than theme tokens.
 */
export function LighthouseMark({ title, ...props }: SVGProps<SVGSVGElement> & { title?: string }) {
  const u = useId().replace(/:/g, '');
  const id = (name: string) => `${u}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;

  return (
    <svg
      viewBox="0 0 200 200"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable={false}
      {...props}
    >
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3E7FCB" />
          <stop offset="0.55" stopColor="#1F5FA8" />
          <stop offset="1" stopColor="#133863" />
        </linearGradient>
        <radialGradient id={id('glow')} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFE7A3" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#F2B84B" stopOpacity="0.45" />
          <stop offset="1" stopColor="#F2B84B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('beamL')} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#FFE7A3" stopOpacity="0.85" />
          <stop offset="1" stopColor="#F2B84B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id('beamR')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFE7A3" stopOpacity="0.85" />
          <stop offset="1" stopColor="#F2B84B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id('tower')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#AEBBCB" />
          <stop offset="0.3" stopColor="#FFFFFF" />
          <stop offset="0.62" stopColor="#E3E9F0" />
          <stop offset="1" stopColor="#7D8C9E" />
        </linearGradient>
        <linearGradient id={id('stripe')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1B3A63" />
          <stop offset="0.3" stopColor="#3A5F8F" />
          <stop offset="0.65" stopColor="#16304F" />
          <stop offset="1" stopColor="#08172B" />
        </linearGradient>
        <linearGradient id={id('glass')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E0A12F" />
          <stop offset="0.4" stopColor="#FFF3C9" />
          <stop offset="1" stopColor="#C98A1A" />
        </linearGradient>
        <linearGradient id={id('roof')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B9C5D3" />
          <stop offset="0.35" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#6E7D90" />
        </linearGradient>
        <linearGradient id={id('rock')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#55657A" />
          <stop offset="0.4" stopColor="#8C99A8" />
          <stop offset="1" stopColor="#2A3A4D" />
        </linearGradient>
        <linearGradient id={id('water')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#194B85" />
          <stop offset="1" stopColor="#0D2643" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" rx="36" fill={url('bg')} />
      <path d="M0 156 L200 156 L200 164 C200 184 184 200 164 200 L36 200 C16 200 0 184 0 164 Z" fill={url('water')} />
      <path d="M100 58 L6 30 L6 86 Z" fill={url('beamL')} />
      <path d="M100 58 L194 30 L194 86 Z" fill={url('beamR')} />
      <circle cx="100" cy="58" r="34" fill={url('glow')} />
      <ellipse cx="100" cy="158" rx="40" ry="7" fill="#08172B" opacity="0.45" />
      <path d="M66 156 C66 146 78 142 100 142 C122 142 134 146 134 156 C134 160 120 162 100 162 C80 162 66 160 66 156 Z" fill={url('rock')} />
      <path d="M84 74 L116 74 L125 148 C125 152 75 152 75 148 Z" fill={url('tower')} />
      <path d="M82 92 C82 95 118 95 118 92 L120 106 C120 110 80 110 80 106 Z" fill={url('stripe')} />
      <path d="M78 120 C78 124 122 124 122 120 L124 134 C124 138 76 138 76 134 Z" fill={url('stripe')} />
      <path d="M95 132 L105 132 L105 146 C105 147 95 147 95 146 Z" fill="#0D2643" />
      <ellipse cx="100" cy="74" rx="24" ry="5" fill="#0D2643" />
      <ellipse cx="100" cy="72.5" rx="24" ry="4" fill="#2A4A75" />
      <rect x="88" y="52" width="24" height="20" fill={url('glass')} />
      <path d="M94 52 L94 72 M100 52 L100 72 M106 52 L106 72" stroke="#8A5C10" strokeWidth="1.2" opacity="0.6" />
      <ellipse cx="100" cy="52" rx="14" ry="3" fill="#0D2643" />
      <path d="M85 52 C85 38 115 38 115 52 Z" fill={url('roof')} />
      <circle cx="100" cy="35" r="3.2" fill={url('roof')} />
      <path d="M28 172 Q45 164 62 172 T96 172" fill="none" stroke="#6FA3E8" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
      <path d="M104 172 Q121 164 138 172 T172 172" fill="none" stroke="#6FA3E8" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
      <path d="M50 186 Q67 179 84 186 T118 186 T150 186" fill="none" stroke="#3E7FCB" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <path d="M92 168 L108 168 M94 176 L106 176 M97 183 L103 183" stroke="#F5C96A" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
