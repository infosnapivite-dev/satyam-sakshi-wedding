import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import img1 from '../../assets/img1.jpg';
import img2 from '../../assets/img2.jpg';
import whiteDividerImg from '../../assets/opening page divider.webp';

export default function OpeningScreen({ onOpen, onSecondImageVisible, onManualScrollRequest }) {
  const [isRemoved, setIsRemoved] = useState(false);
  const [isBlending, setIsBlending] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const img1Ref = useRef(null);
  const promptRef = useRef(null);
  const promptItemsRef = useRef([]);

  const addToPromptRefs = (el) => {
    if (el && !promptItemsRef.current.includes(el)) {
      promptItemsRef.current.push(el);
    }
  };

  // Line-by-line appearing animation for the opening prompt (no floating)
  useEffect(() => {
    if (!promptRef.current || promptItemsRef.current.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        promptItemsRef.current,
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.22,
          delay: 0.2,
          ease: 'power2.out',
          force3D: true,
        }
      );
    }, promptRef);

    return () => ctx.revert();
  }, []);

  const handlePageClick = () => {
    // Ensure background music starts playing immediately on user gesture
    window.dispatchEvent(new CustomEvent('app:play-audio'));

    if (isRemoved) {
      // User tapped while second image is visible: scroll to Page 3 immediately
      if (onManualScrollRequest) onManualScrollRequest();
      return;
    }
    if (isBlending) return;
    setIsBlending(true);

    // Smoothly dissolve the prompt text as requested
    if (promptRef.current) {
      gsap.to(promptRef.current, {
        autoAlpha: 0,
        y: -14,
        scale: 0.96,
        duration: 0.5,
        ease: 'power2.in',
        overwrite: true,
        force3D: true,
        onComplete: () => {
          setShowPrompt(false);
        },
      });
    }

    // Notify parent to reveal subsequent pages & enable smooth scroll
    if (onOpen) onOpen();

    // Smooth GPU-accelerated blend transition adhering to PRD mandates
    gsap.to(img1Ref.current, {
      autoAlpha: 0,
      duration: 1.4,
      ease: 'power2.inOut',
      force3D: true,
      onComplete: () => {
        // Completely remove img1 from DOM after blend finishes
        setIsRemoved(true);
        if (onSecondImageVisible) {
          onSecondImageVisible();
        }
      },
    });
  };

  return (
    <div
      onClick={handlePageClick}
      className="relative w-full h-full min-h-[100dvh] md:min-h-[100cqh] overflow-hidden select-none gpu-layer cursor-pointer"
      aria-label="Opening Page"
    >
      {/* Underlying Image: img2 (Base Layer) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden gpu-layer z-0">
        <img
          src={img2}
          alt="Wedding Backdrop Revealed"
          className="w-full h-full object-cover pointer-events-none select-none gpu-layer"
          draggable={false}
          decoding="async"
        />
      </div>

      {/* Top Image: img1 (Overlaid on img2, fades/blends out on click then removed) */}
      {!isRemoved && (
        <div
          ref={img1Ref}
          className="absolute inset-0 w-full h-full overflow-hidden gpu-layer z-10"
        >
          <img
            src={img1}
            alt="Wedding Cover"
            className="w-full h-full object-cover pointer-events-none select-none gpu-layer"
            draggable={false}
            decoding="async"
          />
        </div>
      )}

      {/* "Tap to Illuminate the Celebrations" Prompt Overlay */}
      {showPrompt && (
        <div
          ref={promptRef}
          className="absolute top-10 sm:top-12 md:top-10 inset-x-0 flex flex-col items-center justify-center pointer-events-none select-none z-20 px-6 text-center gpu-layer"
        >
          <img
            ref={addToPromptRefs}
            src={whiteDividerImg}
            alt="Ornamental Divider"
            className="w-[135px] sm:w-[160px] md:w-[135px] h-auto object-contain mb-1 opacity-95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] pointer-events-none select-none gpu-layer"
            draggable={false}
          />
          <div className="font-cormorant text-[#faf6ee] drop-shadow-[0_2px_14px_rgba(0,0,0,0.92)] leading-[1.18]">
            <p ref={addToPromptRefs} className="text-[26px] sm:text-[30px] md:text-[26px] font-medium tracking-[0.03em] gpu-layer">
              Tap to Illuminate
            </p>
            <p ref={addToPromptRefs} className="text-[22px] sm:text-[26px] md:text-[22px] italic font-normal tracking-[0.02em] gpu-layer">
              the Celebrations of
            </p>
            <p ref={addToPromptRefs} className="text-[24px] sm:text-[28px] md:text-[24px] font-medium tracking-[0.02em] gpu-layer">
              <span className="font-couple">Sakshi</span> <span className="italic font-normal">and</span> <span className="font-couple">Satyam.</span>
            </p>
          </div>
          <img
            ref={addToPromptRefs}
            src={whiteDividerImg}
            alt="Ornamental Divider"
            className="w-[135px] sm:w-[160px] md:w-[135px] h-auto object-contain mt-1 opacity-95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] pointer-events-none select-none gpu-layer"
            draggable={false}
          />
        </div>
      )}
    </div>
  );
}
