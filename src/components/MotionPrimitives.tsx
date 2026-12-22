import React, { useEffect, useRef, useState } from 'react';

/**
 * Ultra-thin scroll progress hairline anchored to the very top of the viewport.
 * Pure compositor transform (scaleX) for zero layout thrash.
 */
export const ScrollProgressBar: React.FC = () => {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const el = barRef.current;
      if (!el) return;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[1.5px] z-50 pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[#0D828E]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};

interface ParallaxFrameProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

/**
 * Smooth vertical scroll parallax wrapper for hero media and editorial photography.
 * Disabled automatically when reduced-motion is preferred.
 */
export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  speed = 0.1,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.5;
      const offset = (rect.top + rect.height * 0.5 - viewportMid) * speed;
      const clamped = Math.max(-28, Math.min(28, offset));
      el.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  tilt?: boolean;
}

/**
 * Clean architectural interactive card wrapper (calm, zero flashy glow or tilt).
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  onClick,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div ref={ref} onClick={onClick} className={`relative ${className}`}>
      {children}
    </div>
  );
};

interface LineRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

/**
 * Masked architectural headline line entrance (clip rise from baseline).
 */
export const LineReveal: React.FC<LineRevealProps> = ({
  children,
  delayMs = 0,
  className = '',
}) => (
  <span className={`block overflow-hidden pb-[0.06em] ${className}`}>
    <span
      className="block animate-curtain-rise"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {children}
    </span>
  </span>
);
