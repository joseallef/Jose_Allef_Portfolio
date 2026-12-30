import { profile } from '@content/home';
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), 'public/image/foto-perfil.jpeg'), 'base64');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 80,
          background: '#0c0c0f',
          color: '#f8fafc',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', width: 640 }}>
          <div style={{ fontSize: 40, color: '#a78bfa' }}>{profile.name}</div>
          <div style={{ marginTop: 20, fontSize: 64, lineHeight: 1.15 }}>{profile.role}</div>
          <div style={{ marginTop: 32, width: 96, height: 8, borderRadius: 4, background: '#7c3aed' }} />
          <div style={{ marginTop: 32, fontSize: 30, color: '#a3a3ad' }}>React, Next.js e TypeScript</div>
        </div>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img
          src={`data:image/jpeg;base64,${photo}`}
          width={340}
          height={340}
          style={{ borderRadius: 170, border: '6px solid #7c3aed', objectFit: 'cover' }}
        />
      </div>
    ),
    size
  );
}
