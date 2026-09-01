'use client';

import React, { useRef, useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ChevronRight } from 'lucide-react';
import { getAssetPath } from '@/lib/utils';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasCompletedRef = useRef(false);
  const safetyTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [videoSrc, setVideoSrc] = useState<string>('');

  const handleComplete = useCallback(() => {
    if (hasCompletedRef.current) return;
    hasCompletedRef.current = true;

    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    const container = containerRef.current;
    const video = videoRef.current;
    if (!container) {
      onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    if (video) {
      tl.to(video, {
        opacity: 0,
        scale: 0.98,
        duration: 0.35,
        ease: 'power2.inOut',
      });
    }

    tl.to(
      container,
      {
        yPercent: -100,
        duration: 0.75,
        ease: 'power4.inOut',
      },
      video ? '-=0.15' : 0
    );
  }, [onComplete]);

  // Determine dedicated PC vs Mobile video preloader
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const targetSrc = getAssetPath(isMobile ? '/mob-loader.mp4' : '/preloader.mp4');
    setVideoSrc(targetSrc);
  }, []);

  // Handle video loading and playback
  useEffect(() => {
    if (!videoSrc) return;

    // Safety fallback in case media completely fails to load (15 seconds)
    safetyTimerRef.current = setTimeout(() => {
      handleComplete();
    }, 15000);

    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If browser blocks ungestured video playback, transition after 2s fallback
          if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
          safetyTimerRef.current = setTimeout(() => {
            handleComplete();
          }, 2000);
        });
      }
    }

    return () => {
      if (safetyTimerRef.current) {
        clearTimeout(safetyTimerRef.current);
      }
    };
  }, [videoSrc, handleComplete]);

  const handleLoadedMetadata = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const duration = e.currentTarget.duration;
    if (duration && !isNaN(duration) && duration > 0) {
      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
      // Wait for exact video duration + 0.5s before completing
      safetyTimerRef.current = setTimeout(() => {
        handleComplete();
      }, (duration + 0.5) * 1000);
    }
  };

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (video.duration && video.currentTime >= video.duration - 0.08) {
      handleComplete();
    }
  };

  const handleBufferWaiting = () => {
    // If domain connection buffers during video playback, allow 2.5s max grace before smooth transition
    if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    safetyTimerRef.current = setTimeout(() => {
      handleComplete();
    }, 2500);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleComplete}
      className="fixed inset-0 bg-[#050505] z-[99999] flex flex-col justify-center items-center select-none overflow-hidden cursor-pointer"
      title="Click or tap anywhere to skip"
    >
      {/* Background Graphic while Video buffers */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0">
        <div className="font-satoshi font-black text-3xl sm:text-5xl text-white tracking-widest uppercase opacity-20 animate-pulse">
          PROSMACK
        </div>
        <div className="mt-4 w-24 h-0.5 bg-accent/40 rounded-full overflow-hidden">
          <div className="w-full h-full bg-accent animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite]" />
        </div>
      </div>

      {/* Adaptive Mobile / PC Video Player */}
      {videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={handleComplete}
          onError={handleComplete}
          onWaiting={handleBufferWaiting}
          onStalled={handleBufferWaiting}
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
          className="w-full h-full object-cover z-10 pointer-events-none"
        />
      )}

      {/* Touch-Friendly Skip Button */}
      <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 z-30 pointer-events-auto">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleComplete();
          }}
          className="flex items-center justify-center gap-2 px-5 py-3 sm:px-7 sm:py-3.5 rounded-full bg-black/85 hover:bg-[#ea0d23] text-white border border-white/30 hover:border-[#ea0d23] shadow-2xl backdrop-blur-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer select-none"
          aria-label="Skip Intro Video"
        >
          <span className="text-xs sm:text-xs font-mono font-bold tracking-widest uppercase leading-none">
            Skip Intro
          </span>
          <ChevronRight className="w-4 h-4 shrink-0 text-white" />
        </button>
      </div>

      {/* Mobile Tap hint */}
      <div className="absolute bottom-7 left-6 z-20 pointer-events-none text-white/50 text-[11px] font-mono sm:hidden">
        Tap anywhere to enter
      </div>
    </div>
  );
}


