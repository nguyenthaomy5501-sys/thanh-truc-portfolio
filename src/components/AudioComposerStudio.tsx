import { useEffect, useMemo, useRef, useState } from 'react';
import { Disc3, Music2, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { DEBATE_SONG_LYRICS, type GalleryImage } from '../data/portfolioData';

interface AudioComposerStudioProps {
  onOpenCover?: (images: GalleryImage[], index: number) => void;
}

const FEATURED_SONG = {
  title: '[CALL ME THE DEBATER 2024] — Bài hát Chủ đề',
  subtitle: 'Gọi Tôi Là Tranh Biện Viên • Học viện Hàng không Việt Nam',
  audioSrc: '/assets/music/call-me-the-debater-2024.mp3',
  coverSrc: '/assets/music/call-me-the-debater-cover.jpg',
  year: '2024',
  credits:
    'Sáng tác lời & giai điệu gốc phục vụ cuộc thi học thuật Đoàn TNCS Hồ Chí Minh Học viện Hàng không Việt Nam',
};

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function AudioComposerStudio({ onOpenCover }: AudioComposerStudioProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lyricsContainerRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<(HTMLButtonElement | null)[]>([]);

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

  // High-frequency 60fps sync while playing so fast rap lines highlight on the exact syllable
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    const tick = () => {
      if (audioRef.current) {
        setCurrentTime(audioRef.current.currentTime || 0);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const activeLyricIndex = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < DEBATE_SONG_LYRICS.length; i++) {
      if (currentTime + 0.08 >= DEBATE_SONG_LYRICS[i].time) {
        idx = i;
      } else {
        break;
      }
    }
    return idx;
  }, [currentTime]);

  // Smoothly scroll inside the lyrics container without scrolling the main page
  useEffect(() => {
    if (!isPlaying) return;
    const container = lyricsContainerRef.current;
    const activeEl = lineRefs.current[activeLyricIndex];
    if (!container || !activeEl) return;

    const targetTop =
      activeEl.offsetTop - container.clientHeight / 2 + activeEl.clientHeight / 2;
    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth',
    });
  }, [activeLyricIndex, isPlaying]);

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

  const jumpToLyric = async (timeSec: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = timeSec;
    setCurrentTime(timeSec);
    if (!isPlaying) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        // ignore autoplay restrictions
      }
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="editorial-card-highlight rounded-[2rem] p-6 md:p-9">
      <audio ref={audioRef} src={FEATURED_SONG.audioSrc} preload="metadata" />

      <div className="grid items-start gap-8 lg:grid-cols-[0.98fr_1.02fr]">
        {/* Left: Cover Artwork + Vinyl + Player + Synced Scrolling Lyrics */}
        <div className="flex flex-col items-center">
          <div className="relative flex w-full max-w-md items-center justify-center py-2">
            <div
              className="pointer-events-none absolute inset-0 rounded-full blur-3xl transition duration-700"
              style={{
                background: 'var(--glow-cobalt)',
                opacity: isPlaying ? 1 : 0.5,
              }}
            />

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
                className="relative z-10 w-52 cursor-pointer overflow-hidden rounded-2xl border border-blue-200/25 shadow-2xl transition hover:scale-[1.02] sm:w-60"
                title="Nhấn để phóng to ảnh bìa ca khúc"
              >
                <img
                  src={FEATURED_SONG.coverSrc}
                  alt={FEATURED_SONG.title}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="bg-[#06112b]/95 px-3.5 py-2.5 text-left">
                  <div className="text-[10px] font-semibold tracking-wider text-sky-300 uppercase">
                    Original Theme Song • {FEATURED_SONG.year}
                  </div>
                  <div className="truncate text-xs font-bold text-white">
                    CALL ME THE DEBATER
                  </div>
                </div>
              </div>

              <div
                className={`-ml-11 flex h-36 w-36 shrink-0 items-center justify-center rounded-full border-4 border-blue-200/20 bg-gradient-to-br from-slate-900 via-[#0a193d] to-black shadow-2xl sm:-ml-13 sm:h-42 sm:w-42 ${
                  isPlaying ? 'animate-spin-slow' : ''
                }`}
              >
                <div className="absolute inset-3 rounded-full border border-white/10" />
                <div className="absolute inset-7 rounded-full border border-white/10" />
                <div className="absolute inset-11 rounded-full border border-white/10" />
                <div className="relative h-15 w-15 overflow-hidden rounded-full border-2 border-sky-300/70 shadow-inner">
                  <img
                    src={FEATURED_SONG.coverSrc}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <div className="h-3 w-3 rounded-full border border-white/75 bg-[#060f26]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Audio Transport Controls */}
          <div className="editorial-subcard mt-3 w-full max-w-md rounded-2xl p-4">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={togglePlay}
                className="btn-cobalt-pill inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition hover:scale-105"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{isPlaying ? 'Tạm dừng phát' : 'Phát bản thu chính thức'}</span>
              </button>

              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-blue-100/90 tabular-nums">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-blue-300/25 text-blue-100 transition hover:border-sky-400"
                  aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="mt-3.5">
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Thanh tua thời lượng bài hát"
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-sky-400"
                style={{
                  background: `linear-gradient(to right, #60a5fa ${progressPct}%, rgba(148,163,184,0.25) ${progressPct}%)`,
                }}
              />
            </div>

            {/* Synced Scrolling Lyrics Box */}
            <div className="mt-4 border-t border-blue-200/15 pt-3.5">
              <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-sky-300/90">
                <span>✦ Lyrics — Call Me The Debater</span>
                <span className="text-[10px] text-blue-200/60">Nhấn vào câu hát để nghe đoạn đó</span>
              </div>
              <div
                ref={lyricsContainerRef}
                className="lyrics-scroll relative h-44 space-y-1.5 overflow-y-auto rounded-xl bg-[#040b1d]/65 px-3.5 py-3 text-left"
              >
                {DEBATE_SONG_LYRICS.map((line, i) => {
                  const isActive = i === activeLyricIndex;
                  return (
                    <button
                      key={`${line.time}-${i}`}
                      ref={(el) => {
                        lineRefs.current[i] = el;
                      }}
                      type="button"
                      onClick={() => jumpToLyric(line.time)}
                      className={`block w-full cursor-pointer rounded-lg px-2 py-1 text-left transition duration-300 ${
                        line.isSection
                          ? 'mt-2 text-[11px] font-bold tracking-widest text-sky-400 uppercase'
                          : isActive
                            ? 'bg-blue-500/20 text-sm font-semibold text-white shadow-sm'
                            : 'text-xs text-blue-100/55 hover:text-blue-100/90'
                      }`}
                    >
                      {line.text}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Songwriting Story */}
        <div className="lg:pt-2">
          <div className="pill-tag inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold">
            <Music2 className="h-3.5 w-3.5 text-sky-300" />
            <span>Music Composer • 2019 – Nay</span>
          </div>

          <h4 className="font-serif-art mt-3 text-2xl font-semibold md:text-4xl">
            Sáng tác Ca khúc Chủ đề Theo Đặt hàng
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-blue-100/85">
            Trực tiếp viết lời, xây dựng giai điệu và hoàn thiện ca khúc chủ đề riêng biệt cho trường học, câu lạc bộ, Đoàn – Hội khoa và các đội ngũ kinh doanh — chuyển tải thông điệp, khát vọng và tinh thần tập thể thành tác phẩm âm nhạc giàu cảm xúc.
          </p>

          <div className="editorial-subcard mt-6 rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
                <Disc3 className={`h-4 w-4 ${isPlaying ? 'animate-spin' : ''}`} />
                <span>Tác phẩm tiêu biểu đang phát</span>
              </span>
              <span className="pill-tag rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                Original MP3
              </span>
            </div>
            <h5 className="mt-2 text-base font-bold text-white md:text-lg">
              {FEATURED_SONG.title}
            </h5>
            <p className="mt-1 text-xs font-medium text-sky-300">{FEATURED_SONG.subtitle}</p>
            <p className="mt-2 text-xs leading-relaxed text-blue-100/80">
              {FEATURED_SONG.credits}
            </p>
          </div>

          <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
            <div className="editorial-subcard rounded-2xl p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ca khúc Học đường &amp; Đoàn – Hội</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-blue-100/75">
                Giai điệu tươi sáng, truyền lửa tuổi trẻ cho các cuộc thi học thuật, chiến dịch tình nguyện và sự kiện sinh viên.
              </p>
            </div>
            <div className="editorial-subcard rounded-2xl p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ca khúc Đội ngũ &amp; Sự kiện Tổng kết</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-blue-100/75">
                Khắc họa bản sắc văn hóa nội bộ cho các đội ngũ kinh doanh, video recap hành trình và đêm Gala vinh danh.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
