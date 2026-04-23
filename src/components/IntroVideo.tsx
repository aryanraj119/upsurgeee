"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface IntroVideoProps {
  onVideoEnd: () => void;
}

declare global {
  interface Window {
    onYouTubeIframeAPIReady: () => void;
    YT: any;
  }
}

export function IntroVideo({ onVideoEnd }: IntroVideoProps) {
  const playerRef = useRef<any>(null);
  const [isMuted, setIsMuted] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [isApiReady, setIsApiReady] = useState(false);
    const [showSkip, setShowSkip] = useState(false);
  
    useEffect(() => {
      // Load YouTube API
      if (!window.YT) {
        const tag = document.createElement('script');
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
  
        window.onYouTubeIframeAPIReady = () => {
          setIsApiReady(true);
        };
      } else {
        setIsApiReady(true);
      }
  
      // Show skip button after a short delay
      const timer = setTimeout(() => setShowSkip(true), 3000);
      return () => {
        clearTimeout(timer);
        if (playerRef.current && playerRef.current.destroy) {
          playerRef.current.destroy();
        }
      };
    }, []);
  
    useEffect(() => {
      if (isApiReady && !playerRef.current) {
        playerRef.current = new window.YT.Player('intro-video-player', {
          videoId: 'U7QkT0qR8EQ',
            playerVars: {
              autoplay: 1,
              controls: 0,
              rel: 0,
              showinfo: 0,
              modestbranding: 1,
              iv_load_policy: 3,
              mute: 0,
              playsinline: 1,
              vq: 'hd1080',
            },
          events: {
            onReady: (event: any) => {
              event.target.setPlaybackQuality('hd1080');
              event.target.unMute();
              event.target.playVideo();
            },
            onStateChange: (event: any) => {
              if (event.data === 1) { // Playing
                setHasStarted(true);
              }
              // YT.PlayerState.ENDED = 0
              if (event.data === 0) {
                onVideoEnd();
              }
            },
          },
        });
      }
    }, [isApiReady, onVideoEnd]);
  
    const startExperience = () => {
      if (playerRef.current) {
        playerRef.current.unMute();
        playerRef.current.playVideo();
        setHasStarted(true);
      }
    };

    const toggleMute = () => {
      if (playerRef.current) {
        if (isMuted) {
          playerRef.current.unMute();
          setIsMuted(false);
        } else {
          playerRef.current.mute();
          setIsMuted(true);
        }
      }
    };
  
    return (
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
        className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
            <div 
              id="intro-video-player" 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[1.15]"
              style={{
                width: 'max(100%, 177.78vh)',
                height: 'max(100%, 56.25vw)',
                minWidth: '100%',
                minHeight: '100%',
              }}
            />
        </div>
  
        <div className="absolute inset-0 bg-transparent z-10" />
  
        <AnimatePresence>
          {!hasStarted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="text-center"
              >
                <div className="mb-8 relative">
                  <div className="absolute -inset-4 border border-gold/30 rounded-full animate-[spin_8s_linear_infinite]" />
                  <div className="p-8 border-2 border-gold/50 rounded-full bg-black/50 shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                    <Play className="h-16 w-16 text-gold fill-gold" />
                  </div>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-cinzel text-gold mb-8 tracking-[0.2em] golden-text">
                  THE WAR BEGINS
                </h2>
                
                <Button
                  onClick={startExperience}
                  className="bg-gold text-black hover:bg-gold-light font-cinzel text-xl px-12 py-8 rounded-none border-2 border-gold shadow-[0_0_20px_rgba(212,175,55,0.4)] group cursor-pointer"
                >
                  ENTER THE ARENA
                </Button>
                
                <p className="mt-6 text-gold/60 font-space uppercase tracking-widest text-sm animate-pulse">
                  Click to Begin Cinematic Experience
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute bottom-12 right-12 z-20 flex items-center gap-8">
          <AnimatePresence>
            {showSkip && hasStarted && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <Button
                  variant="outline"
                  onClick={onVideoEnd}
                  className="bg-black/40 border-gold/50 text-gold hover:bg-gold hover:text-black font-cinzel px-12 py-10 text-2xl rounded-none backdrop-blur-md transition-all group"
                >
                  <span>SKIP INTRO</span>
                  <SkipForward className="ml-4 h-8 w-8 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
  
          {hasStarted && (
            <Button
              variant="outline"
              onClick={toggleMute}
              className="bg-black/40 border-gold/30 text-gold hover:bg-gold/20 p-8 h-auto rounded-none backdrop-blur-md"
            >
              {isMuted ? <VolumeX className="h-10 w-10" /> : <Volume2 className="h-10 w-10" />}
            </Button>
          )}
        </div>
        
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_60%,black_100%)] z-15 pointer-events-none opacity-50" />
      </motion.div>
    );
}
