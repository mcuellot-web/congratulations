import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CELEBRATION_TRACKS, musicEngine } from '../utils/musicEngine';

interface MusicPlayerDockProps {
  isPlaying: boolean;
  awaitingGesture: boolean;
  trackIndex: number;
  onTogglePlay: () => void;
  onSelectTrack: (index: number) => void;
}

export function MusicPlayerDock({
  isPlaying,
  awaitingGesture,
  trackIndex,
  onTogglePlay,
  onSelectTrack,
}: MusicPlayerDockProps) {
  const [volume, setVolume] = useState(0.55);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [bars, setBars] = useState<number[]>([0.2, 0.35, 0.25, 0.4, 0.2]);

  const activeTrack = CELEBRATION_TRACKS[trackIndex] ?? CELEBRATION_TRACKS[0];

  useEffect(() => {
    let rafId: number | null = null;
    const updateBars = () => {
      setBars(musicEngine.getFrequencyBars(5));
      if (isPlaying) {
        rafId = requestAnimationFrame(updateBars);
      }
    };
    if (isPlaying) {
      rafId = requestAnimationFrame(updateBars);
    } else {
      setBars([0.18, 0.28, 0.22, 0.32, 0.18]);
    }
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isPlaying]);

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    if (isMuted && val > 0) {
      setIsMuted(false);
      musicEngine.setMuted(false);
    }
    musicEngine.setVolume(val);
  };

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    musicEngine.setMuted(next);
  };

  return (
    <aside
      aria-label="Reproductor de música de graduación"
      className="fixed bottom-3 right-3 left-3 md:left-auto md:bottom-5 md:right-5 md:w-[400px] z-40"
    >
      {isExpanded && (
        <div className="mb-2 bg-white border border-[#E4DDD3] rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#EFEAE2]">
            <div>
              <p className="text-xs font-medium text-[#7A6F63]">
                5 melodías de graduación <span aria-hidden="true">·</span> Para Tami
              </p>
              <p className="text-sm font-semibold text-[#181512]">Elige una canción</p>
            </div>
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="p-2 text-[#6B6257] hover:text-[#181512] rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#B87A14]"
              aria-label="Cerrar lista de canciones"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          <ul className="mt-2 divide-y divide-[#F3EFE9] max-h-64 overflow-y-auto">
            {CELEBRATION_TRACKS.map((track, idx) => {
              const selected = idx === trackIndex;
              return (
                <li key={track.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTrack(idx)}
                    className={`w-full text-left py-2.5 px-2.5 rounded-lg flex items-center justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-[#B87A14] ${
                      selected
                        ? 'bg-[#F8F3EB] text-[#181512]'
                        : 'hover:bg-[#FAF8F5] text-[#4A4137]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">
                        0{idx + 1}. {track.title}
                      </p>
                      <p className="text-xs text-[#7A6F63] truncate">{track.subtitle}</p>
                    </div>
                    <span className="text-xs font-medium text-[#B87A14] whitespace-nowrap shrink-0 tabular-nums">
                      {selected && isPlaying ? 'Sonando' : `${track.bpm} BPM`}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-3 pt-3 border-t border-[#EFEAE2] flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleMute}
              className="p-1.5 text-[#5C5349] hover:text-[#181512] transition-colors focus-visible:outline-2 focus-visible:outline-[#B87A14]"
              aria-label={isMuted ? 'Activar sonido' : 'Silenciar música'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={isMuted ? 0 : volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label="Volumen de la música"
              className="w-full accent-[#B87A14] cursor-pointer h-1.5"
            />
          </div>
        </div>
      )}

      {/* Compact single-bar player (<= 56px height to stay well under mobile sticky cap) */}
      <div
        className={`h-14 bg-[#181512] text-[#FAF8F5] rounded-xl px-3.5 shadow-lg flex items-center justify-between gap-3 border transition-colors ${
          isPlaying ? 'border-[#C88A1E]/70' : 'border-[#2C2620]'
        }`}
      >
        <button
          type="button"
          onClick={onTogglePlay}
          className="w-9 h-9 rounded-lg bg-[#C88A1E] hover:bg-[#D4962A] text-[#181512] flex items-center justify-center shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-white"
          aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current ml-0.5" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="flex-1 min-w-0 text-left flex items-center gap-2.5 py-1 focus-visible:outline-2 focus-visible:outline-[#D4962A] rounded"
          aria-expanded={isExpanded}
          aria-label="Escoger entre 5 canciones"
        >
          <div className="flex items-end gap-0.5 h-4 shrink-0" aria-hidden="true">
            {bars.map((height, i) => (
              <span
                key={i}
                style={{ transform: `scaleY(${height})` }}
                className="w-0.5 h-full origin-bottom bg-[#E6BA5C] transition-transform duration-75"
              />
            ))}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#FAF8F5] truncate leading-tight">
              0{trackIndex + 1}. {activeTrack.title}
            </p>
            <p className="text-[11px] text-[#C5BCB0] truncate leading-tight">
              {isPlaying
                ? 'Sonando ahora · 5 pistas disponibles'
                : awaitingGesture
                  ? 'Toca cualquier lugar para iniciar audio'
                  : 'Música en pausa'}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onSelectTrack(trackIndex - 1)}
            className="p-2 text-[#C5BCB0] hover:text-white transition-colors rounded-lg focus-visible:outline-2 focus-visible:outline-[#D4962A]"
            aria-label="Canción anterior"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onSelectTrack(trackIndex + 1)}
            className="p-2 text-[#C5BCB0] hover:text-white transition-colors rounded-lg focus-visible:outline-2 focus-visible:outline-[#D4962A]"
            aria-label="Siguiente canción"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="p-2 text-[#C5BCB0] hover:text-white transition-colors rounded-lg focus-visible:outline-2 focus-visible:outline-[#D4962A]"
            aria-label={isExpanded ? 'Ocultar lista de canciones' : 'Ver las 5 canciones'}
          >
            {isExpanded ? <ChevronDown className="w-4 h-4" /> : <Music className="w-4 h-4" />}
            {!isExpanded && <ChevronUp className="sr-only" />}
          </button>
        </div>
      </div>
    </aside>
  );
}
