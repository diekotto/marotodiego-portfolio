import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

// iOS home-screen icon: same mark as app/icon.svg (prompt chevron + amber block cursor), rendered to PNG at build.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0c0d0f' }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <path d="M7 10.5 12.5 16 7 21.5" fill="none" stroke="#e6e4df" strokeWidth="3" strokeLinecap="square" />
          <rect x="16" y="9" width="8" height="14" fill="#f2a33a" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
