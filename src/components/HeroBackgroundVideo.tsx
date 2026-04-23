"use client";

import React, { useEffect, useRef } from 'react';

interface HeroBackgroundVideoProps {
  shouldPlay?: boolean;
}

export function HeroBackgroundVideo({ shouldPlay = true }: HeroBackgroundVideoProps) {
  const playerRef = useRef<any>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (playerRef.current && playerRef.current.playVideo) {
      if (shouldPlay) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    }
  }, [shouldPlay]);

  useEffect(() => {
    const videoId = 'GJKsRRX3v1Q';
    const startSeconds = 44;
    const endSeconds = 132;

    const initPlayer = () => {
      if (playerRef.current) return;
      
      const playerElement = document.getElementById('hero-background-player');
      if (!playerElement) {
        setTimeout(initPlayer, 100);
        return;
      }

      playerRef.current = new window.YT.Player('hero-background-player', {
        videoId: videoId,
        playerVars: {
          autoplay: shouldPlay ? 1 : 0,
          mute: 1,
          loop: 0, 
          controls: 0,
          showinfo: 0,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          enablejsapi: 1,
          start: startSeconds,
          end: endSeconds,
          vq: 'hd1080',
        },
          events: {
            onReady: (event: any) => {
              event.target.setPlaybackQuality('hd1080');
              if (shouldPlay) {
                event.target.playVideo();
              }
            },
            onStateChange: (event: any) => {
              if (event.data === window.YT.PlayerState.PLAYING) {
                if (intervalRef.current) clearInterval(intervalRef.current);
                intervalRef.current = setInterval(() => {
                  if (playerRef.current && playerRef.current.getCurrentTime) {
                    const currentTime = playerRef.current.getCurrentTime();
                    // Loop slightly before the end for a smoother transition
                    if (currentTime >= endSeconds - 0.2) {
                      playerRef.current.seekTo(startSeconds);
                    }
                  }
                }, 250);
              } else if (event.data === window.YT.PlayerState.ENDED) {
                event.target.seekTo(startSeconds);
                event.target.playVideo();
              } else {
                if (intervalRef.current) {
                  clearInterval(intervalRef.current);
                  intervalRef.current = null;
                }
              }
            },
          },
      });
    };

    const timeoutId = setTimeout(() => {
      if (window.YT && window.YT.Player) {
        initPlayer();
      } else {
        const checkAPI = setInterval(() => {
          if (window.YT && window.YT.Player) {
            clearInterval(checkAPI);
            initPlayer();
          }
        }, 100);
      }
    }, 500);

    return () => {
      clearTimeout(timeoutId);
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div 
          id="hero-background-player" 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none scale-[1.15]"
          style={{
            width: 'max(100%, 177.78vh)',
            height: 'max(100%, 56.25vw)',
            minWidth: '100%',
            minHeight: '100%',
          }}
        />
    </div>
  );
}
