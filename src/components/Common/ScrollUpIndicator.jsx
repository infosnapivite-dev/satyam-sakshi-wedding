import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function ScrollUpIndicator({ containerRef }) {
  const indicatorRef = useRef(null);

  useEffect(() => {
    const triggerEl = containerRef?.current;
    const indicatorEl = indicatorRef.current;
    if (!triggerEl || !indicatorEl) return;

    const ctx = gsap.context(() => {
      gsap.set(indicatorEl, { autoAlpha: 0, y: 6 });

      const show = () =>
        gsap.to(indicatorEl, {
          autoAlpha: 1,
          y: 0,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: true,
          force3D: true,
        });

      const hide = () =>
        gsap.to(indicatorEl, {
          autoAlpha: 0,
          y: 6,
          duration: 0.25,
          ease: 'power2.in',
          overwrite: true,
          force3D: true,
        });

      gsap.timeline({
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 65%',
          end: '50% top',
          onEnter: show,
          onLeave: hide,
          onEnterBack: show,
          onLeaveBack: hide,
        },
      });
    }, triggerEl);

    return () => ctx.revert();
  }, [containerRef]);

  return (
    <div
      ref={indicatorRef}
      className="absolute bottom-3.5 sm:bottom-4 md:bottom-3.5 inset-x-0 flex justify-center pointer-events-none select-none z-30 gpu-layer"
    >
      <span className="font-cormorant text-[10px] sm:text-[11px] md:text-[9.5px] tracking-[0.2em] uppercase text-[#faf6ee] bg-[#1a120d]/45 backdrop-blur-[2px] px-3.5 py-1 rounded-full shadow-sm">
        Scroll Up
      </span>
    </div>
  );
}
