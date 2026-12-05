import { useEffect, useState } from 'react';

interface SparkleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
}

const AMBIENT_SPARKLES: SparkleSpec[] = [
  { id: 1, left: '8%', top: '18%', size: 4, delay: '0s', duration: '7s' },
  { id: 2, left: '19%', top: '62%', size: 3, delay: '1.2s', duration: '8.5s' },
  { id: 3, left: '34%', top: '26%', size: 5, delay: '2.4s', duration: '6.8s' },
  { id: 4, left: '48%', top: '76%', size: 3, delay: '0.6s', duration: '9s' },
  { id: 5, left: '63%', top: '14%', size: 4, delay: '1.8s', duration: '7.4s' },
  { id: 6, left: '78%', top: '48%', size: 5, delay: '2.9s', duration: '8.2s' },
  { id: 7, left: '89%', top: '24%', size: 3, delay: '0.9s', duration: '6.5s' },
  { id: 8, left: '92%', top: '72%', size: 4, delay: '2.1s', duration: '7.9s' },
];

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#B87A14] via-[#E6BA5C] to-[#C88A1E] origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

export function AmbientSparkles({ activeMusic }: { activeMusic: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {AMBIENT_SPARKLES.map((item) => (
        <span
          key={item.id}
          style={{
            left: item.left,
            top: item.top,
            width: `${item.size}px`,
            height: `${item.size}px`,
            animationDelay: item.delay,
            animationDuration: activeMusic ? '4.8s' : item.duration,
          }}
          className="absolute rounded-full bg-[#D4962A]/45 animate-[float-sparkle_7s_ease-in-out_infinite]"
        />
      ))}
    </div>
  );
}
