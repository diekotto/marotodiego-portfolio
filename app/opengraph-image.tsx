import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'Diego Maroto — Freelance Cloud & DevOps Architect';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Mirrors the dark "instrument panel" skin; rendered to a static PNG at build time.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0c0d0f',
          color: '#e6e4df',
          fontFamily: 'sans-serif',
          padding: '80px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, color: '#949aa3', fontFamily: 'monospace' }}>
          <span style={{ color: '#f2a33a' }}>$</span>
          <span style={{ marginLeft: 14 }}>diek --describe</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 34, color: '#949aa3' }}>Diego Maroto</div>
          <div style={{ fontSize: 76, fontWeight: 700, marginTop: 16, lineHeight: 1.05 }}>
            Freelance Cloud &amp; DevOps Architect
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#949aa3', fontFamily: 'monospace' }}>
          AWS · Azure · Kubernetes · Terraform · CI/CD — remote, worldwide
        </div>
      </div>
    ),
    { ...size },
  );
}
