import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const Copy = ({ children, animateOnScroll = true, delay = 0, className = '' }) => {
  const containerRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    let splitInstance = null;
    let animFrameId = null;

    const initSplit = () => {
      if (!containerRef.current) return;

      splitInstance = new SplitType(containerRef.current, {
        types: 'lines',
        lineClass: 'split-line',
      });

      if (!splitInstance.lines || splitInstance.lines.length === 0) {
        setIsReady(true);
        return;
      }

      const lineMasks = [];

      splitInstance.lines.forEach((line) => {
        const mask = document.createElement('div');
        mask.className = 'split-line-mask';
        mask.style.overflow = 'hidden';
        mask.style.display = 'block';
        mask.style.textAlign = 'center';
        mask.style.width = '100%';
        mask.style.paddingBottom = '0.08em';

        if (line.parentNode) {
          line.parentNode.insertBefore(mask, line);
          mask.appendChild(line);
          lineMasks.push(line);
        }
      });

      gsap.set(lineMasks, { y: '110%', opacity: 0 });
      setIsReady(true);

      const animationProps = {
        y: '0%',
        opacity: 1,
        duration: 1.15,
        stagger: 0.09,
        ease: 'power4.out',
        delay: delay,
      };

      if (animateOnScroll) {
        gsap.to(lineMasks, {
          ...animationProps,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 88%',
            once: true,
          },
        });
      } else {
        gsap.to(lineMasks, animationProps);
      }
    };

    animFrameId = requestAnimationFrame(initSplit);

    return () => {
      if (animFrameId) cancelAnimationFrame(animFrameId);
      if (splitInstance) {
        try {
          splitInstance.revert();
        } catch (e) {
          // ignore cleanup revert errors
        }
      }
    };
  }, [animateOnScroll, delay, children]);

  return (
    <div
      ref={containerRef}
      className={`copy-text-wrapper ${isReady ? 'is-ready' : 'is-loading'} ${className}`}
      style={{ opacity: isReady ? 1 : 0 }}
    >
      {children}
    </div>
  );
};

export default Copy;
