import React, { useRef } from 'react';
import page8Bg from '../../assets/page 8.jpeg';
import ScrollUpIndicator from '../Common/ScrollUpIndicator';

export default function PageEight() {
  const containerRef = useRef(null);

  return (
    <section
      ref={containerRef}
      id="page-8"
      className="relative w-full h-[100dvh] md:h-[100cqh] min-h-[100dvh] md:min-h-[100cqh] flex-shrink-0 gpu-layer overflow-hidden select-none"
    >
      <img
        src={page8Bg}
        alt="Wedding Celebration Backdrop"
        className="w-full h-full object-cover pointer-events-none select-none gpu-layer"
        draggable={false}
        decoding="async"
      />

      <ScrollUpIndicator containerRef={containerRef} />
    </section>
  );
}
