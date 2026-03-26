'use client';

import Image from 'next/image';
import clsx from 'clsx';
import { useCallback, useEffect, useRef, useState } from 'react';

const LEFT_IMAGES = [
  { src: '/images/side-panel-1.png', alt: 'Barbells and weight plates' },
  { src: '/images/side-panel-5.png', alt: 'Athlete pull-up silhouette' },
  { src: '/images/side-panel-3.png', alt: 'Gymnastic rings' },
  { src: '/images/side-panel-7.png', alt: 'Boxing gloves on hook' },
  { src: '/images/side-panel-11.png', alt: 'Climbing rope' },
  { src: '/images/side-panel-9.png', alt: 'Empty boxing ring' },
];

const RIGHT_IMAGES = [
  { src: '/images/side-panel-2.png', alt: 'Boxing heavy bag' },
  { src: '/images/side-panel-6.png', alt: 'Battle ropes on floor' },
  { src: '/images/side-panel-4.png', alt: 'Kettlebell on gym floor' },
  { src: '/images/side-panel-8.png', alt: 'Heavy barbell on ground' },
  { src: '/images/side-panel-10.png', alt: 'Dumbbell rack' },
  { src: '/images/side-panel-12.png', alt: 'Chalk grip close-up' },
];

const SIZE_PATTERN = ['lg', 'sm', 'md', 'md', 'sm', 'lg'];

function SidePanelImage({ src, alt, side, size = 'md' }) {
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef(null);

  const ref = useCallback((node) => {
    if (observerRef.current) {
      observerRef.current.disconnect();
      observerRef.current = null;
    }
    if (!node) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.05, rootMargin: '100px 0px -30px 0px' }
    );
    observer.observe(node);
    observerRef.current = observer;
  }, []);

  const isLeft = side === 'left';
  const sizes = {
    sm: 'h-[22vh] w-[60%]',
    md: 'h-[32vh] w-[78%]',
    lg: 'h-[42vh] w-[90%]',
  };

  return (
    <div
      ref={ref}
      className={clsx(
        'relative shrink-0 overflow-hidden border border-white/8',
        sizes[size],
        isLeft ? 'self-start' : 'self-end',
        'transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="14vw"
        className={clsx(
          'object-cover grayscale',
          size === 'sm' ? 'opacity-20' : size === 'md' ? 'opacity-30' : 'opacity-25'
        )}
      />
      <div
        className={clsx(
          'absolute inset-0',
          isLeft
            ? 'bg-[linear-gradient(90deg,transparent_0%,rgba(5,5,5,0.6)_100%)]'
            : 'bg-[linear-gradient(90deg,rgba(5,5,5,0.6)_0%,transparent_100%)]'
        )}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.2)_0%,transparent_30%,transparent_70%,rgba(5,5,5,0.4)_100%)]" />
    </div>
  );
}

function useParallaxScroll(innerRef) {
  const rafRef = useRef(0);

  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    function update() {
      const pageScrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (pageScrollable <= 0) return;

      const panelHeight = inner.scrollHeight;
      const viewportHeight = window.innerHeight;
      const panelScrollable = panelHeight - viewportHeight;

      if (panelScrollable <= 0) return;

      const progress = Math.min(window.scrollY / pageScrollable, 1);
      const y = -(progress * panelScrollable);

      inner.style.transform = `translate3d(0, ${y}px, 0)`;
    }

    function onScroll() {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(update);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [innerRef]);
}

function SideColumn({ side, images }) {
  const isLeft = side === 'left';
  const innerRef = useRef(null);

  useParallaxScroll(innerRef);

  return (
    <div
      className={clsx(
        'pointer-events-none fixed top-0 bottom-0 hidden overflow-hidden lg:block',
        isLeft ? 'left-0' : 'right-0'
      )}
      style={{ width: 'calc((100vw - 1120px) / 2)' }}
    >
      <div
        ref={innerRef}
        className={clsx(
          'flex flex-col gap-10 will-change-transform',
          isLeft ? 'items-start' : 'items-end'
        )}
        style={{
          paddingTop: '6rem',
          paddingBottom: '4rem',
          transition: 'transform 0.15s linear',
        }}
      >
        {images.map((img, i) => (
          <SidePanelImage
            key={img.src}
            src={img.src}
            alt={img.alt}
            side={side}
            size={SIZE_PATTERN[i % SIZE_PATTERN.length]}
          />
        ))}
      </div>
    </div>
  );
}

export default function SidePanels() {
  return (
    <>
      <SideColumn side="left" images={LEFT_IMAGES} />
      <SideColumn side="right" images={RIGHT_IMAGES} />
    </>
  );
}
