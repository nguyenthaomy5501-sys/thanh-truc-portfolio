import { useEffect, useRef, useState } from 'react';
import { Disc3, Guitar, Music2, Pause, Play, Sparkles } from 'lucide-react';

const COMPOSITIONS = [
  {
    id: 'youth-anthem',
    title: 'Khúc Ca Thanh Xuân & Đoàn Khoa',
    category: 'Ca khúc chủ đề Đoàn – Hội & CLB Sinh viên',
    year: '2022 – Nay',
    mood: 'Tươi sáng • Tự hào • Kết nối tập thể',
    tempo: 108,
    // Warm acoustic chord arpeggio frequencies (C - G - Am - F)
    chords: [
      [261.63, 329.63, 392.0, 523.25],
      [196.0, 246.94, 392.0, 493.88],
      [220.0, 261.63, 329.63, 440.0],
      [174.61, 261.63, 349.23, 440.0],
    ],
  },
  {
    id: 'team-spirit',
    title: 'Vượt Giới Hạn — Team Spirit Theme',
    category: 'Nhạc chủ đề Đội ngũ Kinh doanh & Sự kiện Tổng kết',
    year: '2024 – Nay',
    mood: 'Truyền lửa • Bứt phá • Giàu cảm xúc',
    tempo: 116,
    // Uplifting progression (D - A - Bm - G)
    chords: [
      [293.66, 369.99, 440.0, 587.33],
      [220.0, 277.18, 329.63, 440.0],
      [246.94, 293.66, 369.99, 493.88],
      [196.0, 246.94, 293.66, 392.0],
    ],
  },
  {
    id: 'school-memories',
    title: 'Giai Điệu Mùa Hè Mái Trường',
    category: 'Sáng tác kỷ niệm Trường học & Video Tri ân',
    year: '2019 – Nay',
    mood: 'Mộc mạc • Acoustic Guitar • Hoài niệm',
    tempo: 94,
    // Nostalgic acoustic progression (G - Em - C - D)
    chords: [
      [196.0, 246.94, 293.66, 392.0],
      [164.81, 246.94, 329.63, 392.0],
      [261.63, 329.63, 392.0, 523.25],
      [293.66, 369.99, 440.0, 587.33],
    ],
  },
];

export function AudioComposerStudio() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const stopPlayback = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, []);

  const pluckNote = (ctx: AudioContext, freq: number, delaySec: number) => {
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    sub.type = 'sine';
    osc.frequency.value = freq;
    sub.frequency.value = freq * 2;

    filter.type = 'lowpass';
    filter.frequency.value = 1800;

    const start = ctx.currentTime + delaySec;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.09, start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + 1.45);

    osc.connect(filter);
    sub.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    sub.start(start);
    osc.stop(start + 1.5);
    sub.stop(start + 1.5);
  };

  const startTrack = (trackIndex: number) => {
    stopPlayback();
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const track = COMPOSITIONS[trackIndex];
    let chordStep = 0;

    const playArpeggioBar = () => {
      const notes = track.chords[chordStep % track.chords.length];
      notes.forEach((freq, i) => {
        pluckNote(ctx, freq, i * 0.22);
      });
      chordStep++;
    };

    playArpeggioBar();
    setIsPlaying(true);
    timerRef.current = window.setInterval(playArpeggioBar, 1450);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopPlayback();
    } else {
      startTrack(selectedIdx);
    }
  };

  const currentTrack = COMPOSITIONS[selectedIdx];

  return (
    <div className="glass-panel-strong rounded-3xl p-6 md:p-8">
      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Vinyl Turntable & Acoustic Visualizer */}
        <div className="flex flex-col items-center text-center">
          <div className="relative flex h-56 w-56 items-center justify-center">
            <div
              className="absolute inset-0 rounded-full blur-2xl transition duration-700"
              style={{
                background: 'var(--hero-orb-1)',
                opacity: isPlaying ? 1 : 0.45,
              }}
            />
            <div
              className={`relative flex h-48 w-48 items-center justify-center rounded-full border-4 border-white/15 bg-gradient-to-br from-slate-900 via-slate-800 to-black shadow-2xl ${
                isPlaying ? 'animate-spin-slow' : ''
              }`}
            >
              {/* Vinyl Grooves */}
              <div className="absolute inset-3 rounded-full border border-white/10" />
              <div className="absolute inset-7 rounded-full border border-white/10" />
              <div className="absolute inset-11 rounded-full border border-white/10" />
              {/* Center Label */}
              <div
                className="flex h-20 w-20 flex-col items-center justify-center rounded-full text-slate-950 shadow-inner"
                style={{ background: 'var(--accent-gradient)' }}
              >
                <Disc3 className="h-6 w-6" />
                <span className="font-tech mt-0.5 text-[9px] font-bold tracking-wider uppercase">
                  TRUC • 2019
                </span>
              </div>
            </div>
          </div>

          <div className="mt-2 text-sm font-bold">{currentTrack.title}</div>
          <button
            type="button"
            onClick={togglePlay}
            className="mt-4 inline-flex cursor-pointer items-center gap-2.5 rounded-full px-6 py-3 text-sm font-bold text-slate-950 shadow-lg transition hover:scale-105"
            style={{ background: 'var(--accent-gradient)' }}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            <span>{isPlaying ? 'Tạm dừng giai điệu Acoustic' : 'Nghe thử Hòa âm Guitar Demo'}</span>
          </button>
          <p className="mt-2.5 max-w-xs text-xs" style={{ color: 'var(--text-muted)' }}>
            Mô phỏng vòng hòa âm Guitar mộc trực tiếp trên trình duyệt • Sẵn sàng tích hợp bản thu MP3 chính thức của Thanh Trúc.
          </p>
        </div>

        {/* Songwriting Repertoire */}
        <div>
          <div
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase"
            style={{
              backgroundColor: 'var(--accent-glow)',
              color: 'var(--accent-primary)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <Music2 className="h-3.5 w-3.5" />
            <span>Music Composer • 2019 – Nay</span>
          </div>

          <h4 className="mt-3 text-2xl font-extrabold md:text-3xl">
            Sáng tác Ca khúc Chủ đề &amp; Huấn luyện Guitar
          </h4>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Viết lời, xây dựng giai điệu theo đặt hàng riêng cho trường học, CLB, Đoàn – Hội khoa và các đội ngũ kinh doanh — chuyển tải tinh thần tập thể thành dấu ấn âm nhạc giàu cảm xúc.
          </p>

          <div className="mt-5 space-y-3">
            {COMPOSITIONS.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedIdx(idx);
                    if (isPlaying) startTrack(idx);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 text-left transition hover:scale-[1.01]"
                  style={{
                    borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    background: active ? 'var(--bg-card)' : 'var(--bg-secondary)',
                  }}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold"
                      style={{
                        background: active ? 'var(--accent-primary)' : 'rgba(148,163,184,0.14)',
                        color: active ? '#090d16' : 'var(--text-primary)',
                      }}
                    >
                      <Guitar className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-bold">{item.title}</div>
                      <div className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                        {item.category}
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 text-[11px] font-medium" style={{ color: 'var(--accent-secondary)' }}>
                        <Sparkles className="h-3 w-3" />
                        <span>{item.mood}</span>
                      </div>
                    </div>
                  </div>
                  <span className="font-tech shrink-0 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                    {item.year}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
