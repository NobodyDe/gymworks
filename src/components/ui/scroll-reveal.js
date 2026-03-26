'use client';

import { useRef, useCallback, useState, Children, cloneElement, isValidElement } from 'react';
import clsx from 'clsx';

const ANIMATION_CLASSES = {
  'fade-up': {
    hidden: 'opacity-0 translate-y-8',
    visible: 'opacity-100 translate-y-0',
  },
  'fade-in': {
    hidden: 'opacity-0',
    visible: 'opacity-100',
  },
  'scale-in': {
    hidden: 'opacity-0 scale-95',
    visible: 'opacity-100 scale-100',
  },
  'slide-right': {
    hidden: 'opacity-0 -translate-x-6',
    visible: 'opacity-100 translate-x-0',
  },
  'slide-left': {
    hidden: 'opacity-0 translate-x-6',
    visible: 'opacity-100 translate-x-0',
  },
};

function useScrollReveal({ threshold = 0.15, once = true, rootMargin = '0px 0px -60px 0px' } = {}) {
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef(null);

  const ref = useCallback(
    (node) => {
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
            if (once) observer.unobserve(node);
          } else if (!once) {
            setIsVisible(false);
          }
        },
        { threshold, rootMargin }
      );

      observer.observe(node);
      observerRef.current = observer;
    },
    [threshold, once, rootMargin]
  );

  return { ref, isVisible };
}

export default function ScrollReveal({
  children,
  animation = 'fade-up',
  delay = 0,
  threshold = 0.15,
  className,
  as: Tag = 'div',
  once = true,
  ...rest
}) {
  const { ref, isVisible } = useScrollReveal({ threshold, once });
  const anim = ANIMATION_CLASSES[animation] || ANIMATION_CLASSES['fade-up'];

  return (
    <Tag
      ref={ref}
      className={clsx(
        'transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
        isVisible ? anim.visible : anim.hidden,
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function StaggerReveal({
  children,
  animation = 'fade-up',
  staggerMs = 120,
  threshold = 0.1,
  className,
  as: Tag = 'div',
  ...rest
}) {
  const { ref, isVisible } = useScrollReveal({ threshold, rootMargin: '0px 0px -40px 0px' });
  const anim = ANIMATION_CLASSES[animation] || ANIMATION_CLASSES['fade-up'];

  return (
    <Tag ref={ref} className={className} {...rest}>
      {Children.map(children, (child, index) =>
        isValidElement(child)
          ? cloneElement(child, {
              className: clsx(
                child.props.className,
                'transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
                isVisible ? anim.visible : anim.hidden
              ),
              style: {
                ...child.props.style,
                transitionDelay: `${index * staggerMs}ms`,
              },
            })
          : child
      )}
    </Tag>
  );
}
