import React, { useState } from 'react';
import { Music, ChevronDown, ChevronUp, ExternalLink, VolumeX, Volume2 } from 'lucide-react';

const SUNO_EMBED_URL = 'https://suno.com/embed/b302e59c-bf9d-40ec-944b-62920d91998f?autoplay=1&loop=1';
const SUNO_SHARE_URL = 'https://suno.com/s/eKfcmpQ8Tb1yNCih';

export default function GameMusicPlayer() {
  const [enabled, setEnabled] = useState(true);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className="card"
      style={{
        padding: '0.75rem 1rem',
        borderRadius: 16,
        background: 'linear-gradient(135deg, #f5f3ff 0%, #eff6ff 60%, #fdf2f8 100%)',
        border: '1.5px solid #ddd6fe',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.6rem'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: enabled
                ? 'linear-gradient(135deg, #7c3aed, #ec4899)'
                : '#cbd5e1',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Music size={15} />
          </div>
          <div style={{ lineHeight: 1.25 }}>
            <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#4c1d95' }}>
              Nhạc nền Game: Curious Forest Quest
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>
              {enabled
                ? 'Phát qua Suno (loop=1) • Bấm "Tắt nhạc" bất kỳ lúc nào để dừng hẳn'
                : 'Đã tắt nhạc nền • Bấm "Bật nhạc" để mở lại'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setEnabled((v) => !v)}
            style={{
              padding: '0.32rem 0.65rem',
              borderRadius: 10,
              border: '1px solid',
              borderColor: enabled ? '#fda4af' : '#8b5cf6',
              background: enabled ? '#fff1f2' : 'linear-gradient(135deg, #7c3aed, #ec4899)',
              color: enabled ? '#be123c' : '#fff',
              fontSize: '0.76rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem'
            }}
          >
            {enabled ? <VolumeX size={13} /> : <Volume2 size={13} />}
            <span>{enabled ? 'Tắt nhạc' : 'Bật nhạc'}</span>
          </button>

          <a
            href={SUNO_SHARE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
            style={{
              padding: '0.32rem 0.6rem',
              borderColor: '#c4b5fd',
              color: '#5b21b6',
              background: '#fff',
              fontSize: '0.76rem',
              textDecoration: 'none'
            }}
          >
            <ExternalLink size={13} /> Mở Suno
          </a>

          {enabled && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setCollapsed((v) => !v)}
              style={{
                padding: '0.32rem 0.6rem',
                borderColor: '#c4b5fd',
                color: '#5b21b6',
                background: '#fff',
                fontSize: '0.76rem'
              }}
            >
              {collapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
              <span>{collapsed ? 'Mở trình phát' : 'Thu gọn'}</span>
            </button>
          )}
        </div>
      </div>

      {enabled && (
        <div style={{ display: collapsed ? 'none' : 'block' }}>
          <iframe
            title="Curious Forest Quest - Suno"
            src={SUNO_EMBED_URL}
            width="100%"
            height="140"
            style={{ borderRadius: 12, border: 'none', background: '#111827' }}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          />
        </div>
      )}
    </div>
  );
}
