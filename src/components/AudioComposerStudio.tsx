import { useEffect, useRef, useState } from 'react';
import { Disc3, Music2, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import type { GalleryImage } from '../data/portfolioData';

interface AudioComposerStudioProps {
  onOpenCover?: (images: GalleryImage[], index: number) => void;
}

const FEATURED_SONG = {
  title: '[CALL ME THE DEBATER 2024] — Bài hát Chủ đề',
  subtitle: 'Gọi Tôi Là Tranh Biện Viên • Học viện Hàng không Việt Nam',
  audioSrc: '/assets/music/call-me-the-debater-2024.mp3',
  coverSrc: '/assets/music/call-me-the-debater-cover.jpg',
  year: '2024',
  credits: 'Sáng tác lời & giai điệu gốc phục vụ cuộc thi học thuật Đoàn TNCS Hồ Chí Minh Học viện Hàng không Việt Nam',
};

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function AudioComposerStudio({ onOpenCover }: AudioComposerStudioProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoaded = () => setDuration(audio.duration || 0);
    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('ended', onEnded);
    if (audio.readyState >= 1) onLoaded();

    return () => {
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="glass-panel-strong rounded-3xl p-6 md:p-9">
      <audio ref={audioRef} src={FEATURED_SONG.audioSrc} preload="metadata" />

      <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Left: Cover Artwork + Spinning Vinyl Record */}
        <div className="flex flex-col items-center">
          <div className="relative flex w-full max-w-md items-center justify-center py-4">
            {/* Ambient Glow */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full blur-3xl transition duration-700"
              style={{
                background: 'var(--hero-orb-1)',
                opacity: isPlaying ? 1 : 0.45,
              }}
            />

            {/* Cover Art Sleeve + Overlapping Vinyl */}
            <div className="relative flex items-center justify-center">
              <div
                onClick={() =>
                  onOpenCover?.(
                    [
                      {
                        src: FEATURED_SONG.coverSrc,
                        title: FEATURED_SONG.title,
                        subtitle: FEATURED_SONG.credits,
                      },
                    ],
                    0
                  )
                }
                className="relative z-10 w-56 cursor-pointer overflow-hidden rounded-2xl border border-white/20 shadow-2xl transition hover:scale-[1.02] sm:w-64"
                title="Nhấn để phóng to ảnh bìa ca khúc"
              >
                <img
                  src={FEATURED_SONG.coverSrc}
                  alt={FEATURED_SONG.title}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="bg-slate-950/90 px-3.5 py-2.5 text-left">
                  <div className="font-tech text-[10px] font-bold tracking-wider text-amber-400 uppercase">
                    Original Theme Song • {FEATURED_SONG.year}
                  </div>
                  <div className="truncate text-xs font-bold text-white">
                    CALL ME THE DEBATER
                  </div>
                </div>
              </div>

              {/* Spinning Vinyl Peeking Out */}
              <div
                className={`-ml-12 flex h-40 w-40 shrink-0 items-center justify-center rounded-full border-4 border-white/15 bg-gradient-to-br from-slate-900 via-slate-800 to-black shadow-2xl sm:-ml-14 sm:h-44 sm:w-44 ${
                  isPlaying ? 'animate-spin-slow' : ''
                }`}
              >
                <div className="absolute inset-3 rounded-full border border-white/10" />
                <div className="absolute inset-7 rounded-full border border-white/10" />
                <div className="absolute inset-11 rounded-full border border-white/10" />
                <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-amber-400/70 shadow-inner">
                  <img
                    src={FEATURED_SONG.coverSrc}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="h-3 w-3 rounded-full border border-white/70 bg-slate-950" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Audio Transport Controls Card */}
          <div
            className="mt-3 w-full max-w-md rounded-2xl border p-4"
            style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
          >
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg transition hover:scale-105"
                style={{ background: 'var(--accent-gradient)' }}
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{isPlaying ? 'Tạm dừng phát' : 'Phát bản thu chính thức'}</span>
              </button>

              <div className="flex items-center gap-3">
                <span className="font-tech text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition hover:border-amber-400"
                  style={{ borderColor: 'var(--border-subtle)' }}
                  aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Seek Bar */}
            <div className="mt-3.5">
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Thanh tua thời lượng bài hát"
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-700 accent-amber-400"
                style={{
                  background: `linear-gradient(to right, #f5b041 ${progressPct}%, rgba(148,163,184,0.25) ${progressPct}%)`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Right: Story & Songwriting Profile */}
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
            Sáng tác Ca khúc Chủ đề Theo Đặt hàng
          </h4>
          <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Trực tiếp viết lời, xây dựng giai điệu và hoàn thiện ca khúc chủ đề riêng biệt cho trường học, câu lạc bộ, Đoàn – Hội khoa và các đội ngũ kinh doanh — chuyển tải thông điệp, khát vọng và tinh thần tập thể thành tác phẩm âm nhạc giàu cảm xúc.
          </p>

          {/* Featured Track Highlight */}
          <div
            className="mt-5 rounded-2xl border p-5"
            style={{ borderColor: 'var(--border-strong)', background: 'var(--bg-secondary)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-tech text-xs font-bold uppercase" style={{ color: 'var(--accent-primary)' }}>
                <Disc3 className={`h-4 w-4 ${isPlaying ? 'animate-spin' : ''}`} />
                <span>Tác phẩm Tiêu biểu Đang chọn</span>
              </span>
              <span className="font-tech rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                Original MP3
              </span>
            </div>
            <h5 className="mt-2 text-base font-extrabold md:text-lg">{FEATURED_SONG.title}</h5>
            <p className="mt-1 text-xs font-medium" style={{ color: 'var(--accent-secondary)' }}>
              {FEATURED_SONG.subtitle}
            </p>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {FEATURED_SONG.credits}
            </p>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div
              className="rounded-2xl border p-4"
              style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ca khúc Học đường &amp; Đoàn – Hội</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Giai điệu tươi sáng, truyền lửa tuổi trẻ cho các cuộc thi học thuật, chiến dịch tình nguyện và sự kiện sinh viên.
              </p>
            </div>
            <div
              className="rounded-2xl border p-4"
              style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-secondary)' }}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: 'var(--accent-secondary)' }}>
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ca khúc Đội ngũ &amp; Sự kiện Tổng kết</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Khắc họa bản sắc văn hóa nội bộ cho các đội ngũ kinh doanh, video recap hành trình và đêm Gala vinh danh.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
