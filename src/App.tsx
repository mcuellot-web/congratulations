import { useEffect, useRef, useState } from 'react';
import {
  Flame,
  Music,
  Pause,
  Play,
  Sparkles,
  Stars,
  Wine,
} from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AmbientSparkles, ScrollProgressBar } from './components/AmbientSparkles';
import { ConfettiCanvas, type ConfettiCanvasHandle } from './components/ConfettiCanvas';
import { CommemorativeSealCard } from './components/CommemorativeSealCard';
import { MusicPlayerDock } from './components/MusicPlayerDock';
import { ResilientImage } from './components/ResilientImage';
import {
  HERO_MILESTONES,
  INITIAL_MESSAGES,
  PERSONAL_CHAPTERS,
  STAGE_WISHES,
  type MessageCategory,
} from './data/tributeData';
import { CELEBRATION_TRACKS, musicEngine } from './utils/musicEngine';
import heroGraduationImg from './assets/images/hero_tami_graduation_1796433220519.jpg';

const STORAGE_TOASTS_KEY = 'tami_grad_toasts_2026';

type MessageFilter = 'all' | MessageCategory;

const CATEGORY_LABELS: Record<MessageCategory, string> = {
  inspiracion: 'Inspiración',
  estudio: 'Seguir estudiando',
  metas: 'Nuevas metas',
};

export default function App() {
  const confettiRef = useRef<ConfettiCanvasHandle | null>(null);
  const lastSparkTimeRef = useRef(0);
  const userPausedRef = useRef(false);

  // Music state (attempts autoplay by default, unlocks on first interaction if browser suspends audio)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [awaitingGesture, setAwaitingGesture] = useState(true);
  const [trackIndex, setTrackIndex] = useState(0);

  // Letter chapter state
  const [activeChapterId, setActiveChapterId] = useState<'dedicacion' | 'estudio' | 'futuro'>(
    'dedicacion'
  );

  // Messages filter state
  const [messageFilter, setMessageFilter] = useState<MessageFilter>('all');

  // Toast & wishes state
  const [selectedWishId, setSelectedWishId] = useState<string>(STAGE_WISHES[0].id);
  const [toastCount, setToastCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TOASTS_KEY);
      if (saved) {
        const num = Number(saved);
        if (!Number.isNaN(num) && num >= 1) return num;
      }
    } catch {
      // Fallback
    }
    return 12;
  });
  const [recentToastConfirm, setRecentToastConfirm] = useState(false);

  // Autoplay default graduation music + opening celebration shower
  useEffect(() => {
    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'mousedown',
      'touchend',
      'click',
      'keydown',
    ];

    const unlockOnGesture = () => {
      if (userPausedRef.current) return;
      musicEngine.unlockSynchronously();
    };

    const cleanupListeners = () => {
      events.forEach((evt) => window.removeEventListener(evt, unlockOnGesture));
    };

    const unsubscribe = musicEngine.subscribe((playing, contextRunning) => {
      setIsMusicPlaying(playing);
      setAwaitingGesture(!contextRunning && !userPausedRef.current);
      if (playing && contextRunning) {
        cleanupListeners();
      }
    });

    const welcomeTimer = window.setTimeout(() => {
      confettiRef.current?.graduationShower();
    }, 320);

    // Attempt immediate autoplay on mount
    const started = musicEngine.tryAutoStart();
    if (started) {
      setIsMusicPlaying(true);
      setAwaitingGesture(false);
    } else {
      events.forEach((evt) => window.addEventListener(evt, unlockOnGesture, { passive: true }));
    }

    return () => {
      clearTimeout(welcomeTimer);
      cleanupListeners();
      unsubscribe();
      musicEngine.pause(false);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TOASTS_KEY, String(toastCount));
    } catch {
      // Ignore storage quota errors
    }
  }, [toastCount]);

  const handleToggleMusic = () => {
    const playing = musicEngine.toggle();
    userPausedRef.current = !playing;
    setIsMusicPlaying(playing);
    setAwaitingGesture(false);
    if (playing) {
      confettiRef.current?.graduationShower();
    }
  };

  const handleSelectTrack = (index: number) => {
    const normalized = (index + CELEBRATION_TRACKS.length) % CELEBRATION_TRACKS.length;
    userPausedRef.current = false;
    setTrackIndex(normalized);
    musicEngine.selectTrack(normalized, true);
    setIsMusicPlaying(true);
    setAwaitingGesture(false);
    confettiRef.current?.burst(window.innerWidth / 2, window.innerHeight * 0.85, 36);
  };

  const triggerCelebration = (event?: React.MouseEvent<HTMLElement>, startMusic = true) => {
    const rect = event?.currentTarget.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight * 0.35;
    confettiRef.current?.burst(x, y, 85);
    confettiRef.current?.sideCannons();
    musicEngine.playCelebrationChime();
    if (startMusic && !isMusicPlaying && !userPausedRef.current) {
      musicEngine.start();
      setIsMusicPlaying(true);
      setAwaitingGesture(false);
    }
  };

  const triggerFireworks = () => {
    confettiRef.current?.fireworks();
    musicEngine.playFireworkSparkle();
  };

  const triggerSideCannons = () => {
    confettiRef.current?.sideCannons();
    musicEngine.playCelebrationChime();
  };

  const triggerGrandFinale = () => {
    confettiRef.current?.grandFinale();
    musicEngine.playGrandFinaleFanfare();
    if (!isMusicPlaying && !userPausedRef.current) {
      musicEngine.start();
      setIsMusicPlaying(true);
      setAwaitingGesture(false);
    }
  };

  const handleToast = (event: React.MouseEvent<HTMLButtonElement>) => {
    setToastCount((prev) => prev + 1);
    setRecentToastConfirm(true);
    triggerCelebration(event, true);
    confettiRef.current?.grandFinale();
    window.setTimeout(() => setRecentToastConfirm(false), 2600);
  };

  const handleSelectWish = (wishId: string, event: React.MouseEvent<HTMLButtonElement>) => {
    setSelectedWishId(wishId);
    const rect = event.currentTarget.getBoundingClientRect();
    confettiRef.current?.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
    musicEngine.playGentleChime();
  };

  const handleMessageClick = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    confettiRef.current?.burst(rect.left + rect.width / 2, rect.top + 24, 22);
    musicEngine.playGentleChime();
  };

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const now = performance.now();
    if (now - lastSparkTimeRef.current > 75) {
      lastSparkTimeRef.current = now;
      confettiRef.current?.trailSpark(e.clientX, e.clientY);
    }
  };

  const activeChapter =
    PERSONAL_CHAPTERS.find((ch) => ch.id === activeChapterId) ?? PERSONAL_CHAPTERS[0];

  const activeWish =
    STAGE_WISHES.find((w) => w.id === selectedWishId) ?? STAGE_WISHES[0];

  const filteredMessages =
    messageFilter === 'all'
      ? INITIAL_MESSAGES
      : INITIAL_MESSAGES.filter((m) => m.category === messageFilter);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAF8F5] text-[#181512]">
        <ScrollProgressBar />
        <AmbientSparkles activeMusic={isMusicPlaying} />
        <ConfettiCanvas ref={confettiRef} />

        {/* Top Bar Contract: 1 row, 3 strict zones separated by gap-8 */}
        <header className="sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E4DDD3]">
          <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
            <a
              href="#inicio"
              className="font-serif text-lg font-semibold tracking-tight text-[#181512] whitespace-nowrap shrink-0"
            >
              Para Tami · 2026
            </a>

            <nav
              aria-label="Navegación principal"
              className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C5349]"
            >
              <a
                href="#inicio"
                className="hover:text-[#181512] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Inicio
              </a>
              <a
                href="#dedicatoria"
                className="hover:text-[#181512] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Dedicatoria
              </a>
              <a
                href="#mensajes"
                className="hover:text-[#181512] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Mensajes
              </a>
              <a
                href="#brindis"
                className="hover:text-[#181512] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Brindis
              </a>
            </nav>

            <div className="shrink-0">
              <button
                type="button"
                onClick={triggerGrandFinale}
                className="px-4 py-2 text-xs font-semibold bg-[#181512] text-[#FAF8F5] rounded-lg hover:bg-[#2E2822] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B87A14]"
              >
                Gran Final
              </button>
            </div>
          </div>
        </header>

        <main id="inicio" className="relative z-10">
          {/* Section 1: Split-Screen Editorial Hero with golden cursor trail */}
          <section
            onPointerMove={handleHeroPointerMove}
            className="max-w-[1200px] mx-auto px-6 pt-12 pb-10 lg:pt-16 lg:pb-14"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 flex flex-col justify-between py-2"
              >
                <div>
                  <p className="text-sm font-medium text-[#8C5B10]">
                    Celebración de Graduación <span aria-hidden="true">·</span> Promoción 2026
                  </p>

                  <h1 className="font-serif text-[clamp(2.35rem,4.4vw,3.75rem)] leading-[1.08] tracking-tight text-[#181512] mt-4 [text-wrap:balance]">
                    ¡Felicidades por tu graduación, Tami!
                  </h1>

                  <p className="text-base md:text-lg text-[#4A4137] leading-relaxed mt-6 max-w-xl">
                    Hoy celebramos un logro construido con disciplina, inteligencia y entrega. Que
                    esta música de graduación y estas palabras te inspiren a seguir estudiando,
                    descubriendo y conquistando metas cada vez más altas.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E4DDD3] flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={triggerGrandFinale}
                    className="px-5 py-3 text-sm font-semibold bg-[#181512] text-[#FAF8F5] rounded-lg hover:bg-[#2E2822] active:scale-[0.98] transition-all inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B87A14]"
                  >
                    <Flame className="w-4 h-4 text-[#E6BA5C]" />
                    <span>Gran espectáculo</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleMusic}
                    className="px-5 py-3 text-sm font-semibold bg-[#F3EFE9] text-[#181512] border border-[#DDD4C7] rounded-lg hover:bg-[#EAE3D8] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B87A14]"
                  >
                    {isMusicPlaying ? (
                      <>
                        <Pause className="w-4 h-4 text-[#B87A14]" />
                        <span>Pausar música</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 text-[#B87A14]" />
                        <span>Activar música</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={triggerFireworks}
                    className="px-4 py-3 text-sm font-medium text-[#8C5B10] hover:text-[#181512] hover:bg-[#EFEAE2] rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B87A14]"
                  >
                    <Stars className="w-4 h-4" />
                    <span>Fuegos de gala</span>
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
              >
                <div
                  className={`h-full min-h-[320px] lg:min-h-[440px] rounded-2xl overflow-hidden border bg-[#EFEAE2] transition-all duration-500 ${
                    isMusicPlaying
                      ? 'border-[#C88A1E] shadow-[0_22px_55px_-20px_rgba(184,122,20,0.5)]'
                      : 'border-[#E4DDD3]'
                  }`}
                >
                  <ResilientImage
                    src={heroGraduationImg}
                    alt="Birrete negro de graduación con borla dorada junto a un diploma con cinta champán y peonías blancas"
                    title="Felicidades, Tami · Promoción 2026"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </motion.div>
            </div>

            {/* Full-width 4-column milestone strip below the hero split */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-[#E4DDD3] divide-y lg:divide-y-0 lg:divide-x divide-[#E4DDD3]">
              {HERO_MILESTONES.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.12 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="py-5 px-4 first:pl-0 lg:px-6"
                >
                  <p className="font-serif text-2xl md:text-3xl font-semibold text-[#181512] tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-sm font-medium text-[#181512] mt-1">{item.label}</p>
                  <p className="text-xs text-[#6B6257] mt-0.5">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Section 2: Personalized Editorial Letter + 5-Song Selector */}
          <section
            id="dedicatoria"
            className="max-w-[1200px] mx-auto px-6 py-16 md:py-20 border-b border-[#E4DDD3]"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4DDD3]">
              <div>
                <p className="text-xs font-medium text-[#8C5B10]">
                  01. Palabras de felicitación <span aria-hidden="true">·</span> Edición especial
                </p>
                <h2 className="font-serif text-3xl md:text-4xl text-[#181512] mt-2 [text-wrap:balance]">
                  Un logro enorme y el impulso para seguir creciendo
                </h2>
              </div>

              {/* Interactive chapter segmented control */}
              <div
                role="tablist"
                aria-label="Capítulos de la dedicatoria"
                className="inline-flex items-center gap-1 p-1 bg-[#EFEAE2] rounded-lg self-start md:self-auto"
              >
                {PERSONAL_CHAPTERS.map((chapter) => {
                  const isActive = chapter.id === activeChapterId;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveChapterId(chapter.id);
                        musicEngine.playGentleChime();
                      }}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B87A14] ${
                        isActive
                          ? 'bg-white text-[#181512] shadow-xs'
                          : 'text-[#5C5349] hover:text-[#181512]'
                      }`}
                    >
                      {chapter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-8 max-w-prose">
                <AnimatePresence mode="wait">
                  <motion.article
                    key={activeChapter.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h3 className="font-serif text-2xl md:text-3xl text-[#181512] mb-6">
                      {activeChapter.title}
                    </h3>

                    <div className="space-y-5 text-base md:text-[17px] leading-[1.8] text-[#332C25]">
                      {activeChapter.paragraphs.map((paragraph, index) => (
                        <p
                          key={index}
                          className={
                            index === 0
                              ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#B87A14]'
                              : ''
                          }
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    <blockquote className="my-8 py-6 border-y border-[#E4DDD3] font-serif italic text-xl md:text-2xl text-[#181512] leading-relaxed">
                      {activeChapter.highlightQuote}
                    </blockquote>

                    <div className="flex items-center justify-between text-sm text-[#5C5349]">
                      <span>Con admiración y los mejores deseos, de parte de un buen amigo</span>
                      <span className="tabular-nums">Graduación · 2026</span>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>

              <aside className="lg:col-span-4 space-y-6">
                <CommemorativeSealCard />

                <div className="bg-white border border-[#E4DDD3] rounded-2xl p-6">
                  <p className="text-xs text-[#7A6F63]">
                    Banda sonora <span aria-hidden="true">·</span> 5 canciones de graduación
                  </p>
                  <p className="font-serif text-lg text-[#181512] mt-1">
                    Escoge tu melodía favorita
                  </p>
                  <p className="text-sm text-[#5C5349] mt-2">
                    Cinco piezas ceremoniales creadas para acompañar esta celebración.
                  </p>
                  <div className="mt-4 space-y-1.5">
                    {CELEBRATION_TRACKS.map((track, idx) => {
                      const active = idx === trackIndex && isMusicPlaying;
                      return (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => handleSelectTrack(idx)}
                          className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium flex items-center justify-between gap-2 transition-colors border ${
                            active
                              ? 'bg-[#181512] text-[#FAF8F5] border-[#181512]'
                              : 'bg-[#FAF8F5] text-[#181512] border-[#E4DDD3] hover:bg-[#F3EFE9]'
                          }`}
                        >
                          <span className="truncate">
                            0{idx + 1}. {track.title}
                          </span>
                          <span className="shrink-0 inline-flex items-center gap-1">
                            <Music className="w-3.5 h-3.5" />
                            <span>{active ? 'Sonando' : 'Escuchar'}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </aside>
            </div>
          </section>

          {/* Section 3: Curated Motivating Messages Wall (No add-message form) */}
          <section
            id="mensajes"
            className="max-w-[1200px] mx-auto px-6 py-16 md:py-20 border-b border-[#E4DDD3]"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-xs font-medium text-[#8C5B10]">
                  02. Mensajes de inspiración <span aria-hidden="true">·</span> Seguir estudiando
                </p>
                <h2 className="font-serif text-3xl md:text-4xl text-[#181512] mt-2 [text-wrap:balance]">
                  Palabras para inspirar tu camino, Tami
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filtrar mensajes por temática"
                className="inline-flex items-center gap-1 p-1 bg-[#EFEAE2] rounded-lg self-start lg:self-auto"
              >
                {(
                  [
                    { id: 'all', label: 'Todos' },
                    { id: 'inspiracion', label: 'Inspiración' },
                    { id: 'estudio', label: 'Seguir estudiando' },
                    { id: 'metas', label: 'Nuevas metas' },
                  ] as const
                ).map((tab) => {
                  const selected = messageFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setMessageFilter(tab.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B87A14] ${
                        selected
                          ? 'bg-white text-[#181512] shadow-xs'
                          : 'text-[#5C5349] hover:text-[#181512]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredMessages.map((msg, idx) => (
                <motion.article
                  key={msg.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3 }}
                  onClick={handleMessageClick}
                  className="cursor-pointer bg-white border border-[#E4DDD3] hover:border-[#C88A1E]/75 rounded-2xl p-6 md:p-7 flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    <p className="text-xs text-[#7A6F63]">
                      {CATEGORY_LABELS[msg.category]} <span aria-hidden="true">·</span> Graduación 2026
                    </p>
                    <h3 className="font-serif text-xl text-[#181512] mt-2">{msg.title}</h3>
                    <p className="mt-3 text-[15px] md:text-base text-[#29231E] leading-relaxed">
                      “{msg.body}”
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EFEAE2] flex items-center justify-end">
                    <span className="text-xs italic text-[#6B6257]">{msg.signature}</span>
                  </div>
                </motion.article>
              ))}
            </div>

            <p className="mt-10 text-center font-serif italic text-lg text-[#4A4137]">
              Con el deseo sincero de verte seguir estudiando y brillando siempre — de parte de un
              buen amigo.
            </p>
          </section>

          {/* Section 4: Interactive Toast & Celebration Effects Finale */}
          <section id="brindis" className="max-w-[1200px] mx-auto px-6 py-16 md:py-20">
            <div className="bg-[#181512] text-[#FAF8F5] rounded-2xl p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-6">
                  <p className="text-xs font-medium text-[#E6BA5C]">
                    03. Brindis de honor <span aria-hidden="true">·</span> Efectos de gala
                  </p>
                  <h2 className="font-serif text-3xl md:text-4xl text-white mt-3 [text-wrap:balance]">
                    Elige un deseo para tus próximos pasos y celebremos hoy
                  </h2>
                  <p className="text-sm md:text-base text-[#D3CBC0] leading-relaxed mt-4 max-w-lg">
                    Selecciona una tarjeta para leer una dedicatoria de aliento y activa cañones
                    laterales, fuegos de gala o el gran espectáculo final.
                  </p>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeWish.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-6 p-5 rounded-xl bg-[#241F1B] border border-[#38302A]"
                    >
                      <p className="text-xs text-[#E6BA5C]">{activeWish.subtitle}</p>
                      <p className="font-serif text-xl text-white mt-1">{activeWish.title}</p>
                      <p className="text-sm text-[#E2DBD1] mt-2 leading-relaxed">
                        {activeWish.note}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleToast}
                      className="px-5 py-3 text-sm font-semibold bg-[#C88A1E] text-[#181512] rounded-lg hover:bg-[#D4962A] active:scale-[0.98] transition-all inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <Wine className="w-4 h-4" />
                      <span>¡Brindar por Tami!</span>
                    </button>

                    <button
                      type="button"
                      onClick={triggerSideCannons}
                      className="px-4 py-3 text-sm font-medium bg-[#27211C] text-[#FAF8F5] border border-[#3F352D] rounded-lg hover:border-[#E6BA5C] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E6BA5C]"
                    >
                      <Sparkles className="w-4 h-4 text-[#E6BA5C]" />
                      <span>Cañones</span>
                    </button>

                    <button
                      type="button"
                      onClick={triggerFireworks}
                      className="px-4 py-3 text-sm font-medium bg-[#27211C] text-[#FAF8F5] border border-[#3F352D] rounded-lg hover:border-[#E6BA5C] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E6BA5C]"
                    >
                      <Stars className="w-4 h-4 text-[#E6BA5C]" />
                      <span>Fuegos de gala</span>
                    </button>

                    <button
                      type="button"
                      onClick={triggerGrandFinale}
                      className="px-4 py-3 text-sm font-medium bg-[#27211C] text-[#FAF8F5] border border-[#3F352D] rounded-lg hover:border-[#E6BA5C] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E6BA5C]"
                    >
                      <Flame className="w-4 h-4 text-[#E6BA5C]" />
                      <span>Gran Final</span>
                    </button>
                  </div>

                  <div className="mt-5 text-sm text-[#D3CBC0] flex items-center gap-3">
                    <span>
                      <span className="font-serif text-2xl text-white tabular-nums mr-2">
                        {toastCount}
                      </span>
                      brindis celebrados
                    </span>
                    {recentToastConfirm && (
                      <span className="inline-flex items-center gap-1 text-xs text-[#E6BA5C]">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>¡Salud, Tami!</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {STAGE_WISHES.map((wish) => {
                    const selected = wish.id === selectedWishId;
                    return (
                      <motion.button
                        key={wish.id}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={(e) => handleSelectWish(wish.id, e)}
                        className={`text-left p-5 rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-[#E6BA5C] ${
                          selected
                            ? 'bg-[#2A231D] border-[#E6BA5C] text-white'
                            : 'bg-[#1F1B17] border-[#332C26] text-[#D3CBC0] hover:border-[#594E44]'
                        }`}
                      >
                        <p className="text-xs text-[#E6BA5C]">{wish.subtitle}</p>
                        <p className="font-serif text-lg text-white mt-1.5">{wish.title}</p>
                        <p className="text-xs text-[#A99F94] mt-3">
                          {selected ? 'Deseo seleccionado' : 'Pulsa para leer'}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="relative z-10 border-t border-[#E4DDD3] bg-[#FAF8F5]">
          <div className="max-w-[1200px] mx-auto px-6 py-8 pb-24 md:pb-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B6257]">
            <p>
              Con admiración para Tami <span aria-hidden="true">·</span> De parte de un buen amigo{' '}
              <span aria-hidden="true">·</span> Promoción 2026
            </p>
            <div className="flex items-center gap-5">
              <a href="#inicio" className="hover:text-[#181512] transition-colors">
                Volver arriba
              </a>
              <a href="#dedicatoria" className="hover:text-[#181512] transition-colors">
                Dedicatoria
              </a>
              <a href="#mensajes" className="hover:text-[#181512] transition-colors">
                Mensajes
              </a>
            </div>
          </div>
        </footer>

        <MusicPlayerDock
          isPlaying={isMusicPlaying}
          awaitingGesture={awaitingGesture}
          trackIndex={trackIndex}
          onTogglePlay={handleToggleMusic}
          onSelectTrack={handleSelectTrack}
        />
      </div>
    </MotionConfig>
  );
}
