import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollUpIndicator from '../Common/ScrollUpIndicator';
import page6Bg from '../../assets/page6.jpg';
import omLogo from '../../assets/om logo.png';
import ganeshaLogo from '../../assets/ganesha logo.png';
import kalashImg from '../../assets/kalash.webp';

export default function PageSix() {
  const containerRef = useRef(null);
  const textItemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth cascade appearing animation for each and every element
      gsap.fromTo(
        textItemsRef.current,
        { autoAlpha: 0, y: 14 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power2.out',
          force3D: true,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => {
    if (el && !textItemsRef.current.includes(el)) {
      textItemsRef.current.push(el);
    }
  };

  return (
    <section
      ref={containerRef}
      id="page-6"
      className="relative w-full h-[100dvh] md:h-[100cqh] min-h-[100dvh] md:min-h-[100cqh] flex-shrink-0 gpu-layer overflow-hidden select-none"
      style={{ containerType: 'size' }}
    >
      {/* Background Image: Stone Pillar, Floral Urli, Ledge & Landscape */}
      <img
        src={page6Bg}
        alt="Wedding Invitation Formal Announcement"
        className="w-full h-full object-cover pointer-events-none select-none gpu-layer"
        draggable={false}
        decoding="async"
      />

      {/* Invitation Text Container (Proportionally Scaled for All Mobile & Desktop Screen Sizes) */}
      <div
        className="absolute left-[16%] right-[1.5%] flex flex-col items-center justify-center text-center pointer-events-none select-none gpu-layer z-20 px-1"
        style={{ top: '2%' }}
      >
        {/* Sacred Om Emblem */}
        <div ref={addToRefs} className="flex justify-center w-full gpu-layer" style={{ marginBottom: '0.3cqh' }}>
          <img
            src={omLogo}
            alt="Om Emblem"
            className="h-auto object-contain pointer-events-none select-none drop-shadow-sm gpu-layer"
            style={{ width: 'clamp(22px, min(3.5cqh, 7.6cqw), 35px)' }}
            draggable={false}
          />
        </div>

        {/* Auspicious Lord Ganesha Emblem */}
        <div ref={addToRefs} className="flex justify-center w-full gpu-layer" style={{ marginBottom: '0.3cqh' }}>
          <img
            src={ganeshaLogo}
            alt="Lord Ganesha Emblem"
            className="h-auto object-contain pointer-events-none select-none drop-shadow-sm gpu-layer"
            style={{ width: 'clamp(31px, min(4.8cqh, 10.6cqw), 48px)' }}
            draggable={false}
          />
        </div>

        {/* Divine Invocation in Hindi */}
        <p
          ref={addToRefs}
          className="font-hindi text-[#382419] tracking-wider font-normal leading-tight gpu-layer"
          style={{
            fontSize: 'clamp(11.5px, min(1.83cqh, 3.95cqw), 17px)',
            marginBottom: '0.8cqh',
          }}
        >
          ॥ श्री गणेशाय नमः ॥
        </p>

        {/* Blessings Header */}
        <p
          ref={addToRefs}
          className="font-cormorant italic font-medium text-[#382419] leading-tight gpu-layer"
          style={{
            fontSize: 'clamp(12px, min(1.93cqh, 4.15cqw), 17.5px)',
            marginBottom: '0.35cqh',
          }}
        >
          With the grace of the Almighty <br />and the heavenly blessings from our forefathers
        </p>

        {/* Grandparents */}
        <h3
          ref={addToRefs}
          className="font-cormorant font-medium text-[#382419] leading-snug gpu-layer"
          style={{ fontSize: 'clamp(13.5px, min(2.25cqh, 4.8cqw), 20.5px)' }}
        >
          Smt. Madhu Mehrotra
        </h3>

        <h3
          ref={addToRefs}
          className="font-cormorant font-medium text-[#382419] leading-snug gpu-layer"
          style={{
            fontSize: 'clamp(9.5px, min(1.65cqh, 3.45cqw), 13.5px)',
            marginBottom: '0.8cqh',
          }}
        >
          (Wife of the late Shri Sunil Kumar Mehrotra)
        </h3>

        <div ref={addToRefs} className="flex justify-center w-full gpu-layer" style={{ marginBlock: '0.15cqh' }}>
          <img
            src={kalashImg}
            alt="Kalash"
            className="h-auto object-contain pointer-events-none select-none drop-shadow-sm gpu-layer"
            style={{ width: 'clamp(24px, min(3.9cqh, 8.3cqw), 36px)' }}
            draggable={false}
          />
        </div>

        {/* Formal Invitation Request */}
        <div style={{ marginBottom: '1.15cqh' }}>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] leading-[1.15] tracking-wide gpu-layer"
            style={{ fontSize: 'clamp(10.5px, min(1.72cqh, 3.55cqw), 15px)' }}
          >
            together with her loved ones,
          </p>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] leading-[1.15] tracking-wide gpu-layer"
            style={{ fontSize: 'clamp(10.5px, min(1.72cqh, 3.55cqw), 15px)' }}
          >
            the Mehrotra family requests the honour of your presence
          </p>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] leading-[1.15] tracking-wide gpu-layer"
            style={{ fontSize: 'clamp(10.5px, min(1.72cqh, 3.55cqw), 15px)' }}
          >
            at the wedding of her beloved grandson
          </p>
        </div>

        {/* Groom Name */}
        <h2
          ref={addToRefs}
          className="font-couple font-normal text-[#382419] uppercase leading-none gpu-layer"
          style={{
            fontSize: 'clamp(23px, min(3.85cqh, 8.2cqw), 35px)',
            marginBlock: '0.5cqh',
            letterSpacing: '0.06em',
          }}
        >
          SATYAM
        </h2>

        {/* Groom Family Details */}
        <div style={{ marginBottom: '1.15cqh' }}>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] leading-snug gpu-layer"
            style={{ fontSize: 'clamp(10.5px, min(1.72cqh, 3.55cqw), 15px)' }}
          >
            Son of Mrs. Roli Mehrotra &amp; Mr. Kishan Mehrotra
          </p>
        </div>

        {/* Connecting Word */}
        <p
          ref={addToRefs}
          className="font-cormorant italic font-medium text-[#382419] leading-none gpu-layer"
          style={{
            fontSize: 'clamp(12px, min(2.0cqh, 4.3cqw), 18px)',
            marginBlock: '0.5cqh',
          }}
        >
          with
        </p>

        {/* Bride Name */}
        <h2
          ref={addToRefs}
          className="font-couple font-normal text-[#382419] uppercase leading-none gpu-layer"
          style={{
            fontSize: 'clamp(23px, min(3.85cqh, 8.2cqw), 35px)',
            marginBlock: '0.5cqh',
            letterSpacing: '0.06em',
          }}
        >
          SAKSHI
        </h2>

        {/* Bride Family Details */}
        <div>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] leading-snug gpu-layer"
            style={{ fontSize: 'clamp(10.5px, min(1.72cqh, 3.55cqw), 15px)' }}
          >
            Daughter of Mrs. Sangeeta &amp; Mr. Shekhar Keshri
          </p>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] leading-snug gpu-layer"
            style={{ fontSize: 'clamp(10.5px, min(1.72cqh, 3.55cqw), 15px)' }}
          >
            Granddaughter of Late Shri Satish Kr. Keshri
          </p>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] leading-snug gpu-layer"
            style={{ fontSize: 'clamp(10.5px, min(1.72cqh, 3.55cqw), 15px)' }}
          >
            &amp; Smt. Rita Keshri
          </p>
        </div>

        {/* Venue */}
        <div style={{ marginTop: '1.15cqh' }}>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] leading-snug gpu-layer"
            style={{ fontSize: 'clamp(10.5px, min(1.72cqh, 3.55cqw), 15px)' }}
          >
            at
          </p>
          <p
            ref={addToRefs}
            className="font-cormorant font-medium text-[#382419] leading-snug gpu-layer"
            style={{ fontSize: 'clamp(10.5px, min(1.72cqh, 3.55cqw), 15px)' }}
          >
            Alila Fort, Bishangarh
          </p>
        </div>
      </div>

      <ScrollUpIndicator containerRef={containerRef} />
    </section>
  );
}
