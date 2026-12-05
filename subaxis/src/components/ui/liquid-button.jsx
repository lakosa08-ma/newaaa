import { useId, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

const DROPS = [
  { left: '16%', size: 'small', delay: 0.05, duration: 1.25 },
  { left: '35%', size: 'large', delay: 0.45, duration: 1.4 },
  { left: '65%', size: 'tiny', delay: 0.85, duration: 1.15 },
  { left: '84%', size: 'medium', delay: 0.2, duration: 1.35 },
];

export default function LiquidButton({
  text = 'Get started',
  children,
  className = '',
  isDripping = false,
  href,
  type = 'button',
  onClick,
  ...props
}) {
  const containerRef = useRef(null);
  const filterId = `liquid-goo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const mouseX = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 320, damping: 22 });
  const cursorPercent = useMotionValue(50);
  const springCursorPercent = useSpring(cursorPercent, { stiffness: 280, damping: 24 });
  const [isHovered, setIsHovered] = useState(false);
  const reduceMotion = useReducedMotion();
  const content = children || text;
  const activeState = !reduceMotion && (isDripping || isHovered) ? 'hover' : 'initial';
  const MotionControl = href ? motion.a : motion.button;

  const updatePointer = (clientX) => {
    const bounds = containerRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const relativeX = clientX - bounds.left;
    mouseX.set(relativeX - bounds.width / 2);
    cursorPercent.set(Math.max(16, Math.min(84, (relativeX / bounds.width) * 100)));
  };

  return (
    <span
      ref={containerRef}
      className="liquid-button-shell"
      onMouseMove={(event) => updatePointer(event.clientX)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        mouseX.set(0);
      }}
      onTouchStart={(event) => {
        setIsHovered(true);
        if (event.touches[0]) updatePointer(event.touches[0].clientX);
      }}
      onTouchMove={(event) => {
        if (event.touches[0]) updatePointer(event.touches[0].clientX);
      }}
      onTouchEnd={() => {
        setIsHovered(false);
        mouseX.set(0);
      }}
      onTouchCancel={() => {
        setIsHovered(false);
        mouseX.set(0);
      }}
    >
      <svg className="liquid-button-filter" aria-hidden="true" focusable="false">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB" x="-30%" y="-20%" width="160%" height="380%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4.5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <MotionControl
        {...(href ? { href } : { type })}
        {...props}
        onClick={onClick}
        className={`button button-primary liquid-button ${className}`.trim()}
        whileHover={reduceMotion ? undefined : { scale: 1.025 }}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 450, damping: 24 }}
      >
        <span className="liquid-button-visual" style={{ filter: `url(#${filterId})` }} aria-hidden="true">
          <span className="liquid-button-body">
            <span className="liquid-button-measure">{content}</span>
            <span className="liquid-button-sheen" />
          </span>
          {DROPS.map((drop) => (
            <LiquidDrop key={drop.left} {...drop} mouseX={springX} activeState={activeState} />
          ))}
          <CursorDrop cursorPercent={springCursorPercent} activeState={activeState} />
        </span>
        <span className="liquid-button-label">{content}</span>
      </MotionControl>
    </span>
  );
}

function LiquidDrop({ left, size, delay, duration, mouseX, activeState }) {
  const factor = duration * 4.5;
  const x = useTransform(mouseX, [-150, 150], [-factor, factor]);
  return (
    <motion.span
      className={`liquid-drop liquid-drop-${size}`}
      style={{ left, x }}
      initial="initial"
      animate={activeState}
      variants={{
        initial: { y: 0, scale: 0, opacity: 0, transition: { duration: 0.18 } },
        hover: {
          y: [0, 5, 18, 32, 60, 85],
          scale: [0, 1.15, 1, 1, 0.85, 0],
          scaleX: [0.8, 1.35, 0.7, 1.12, 0.92, 0.55],
          scaleY: [0.8, 0.72, 1.55, 0.92, 1.08, 0.55],
          opacity: [0, 1, 1, 1, 0.85, 0],
          transition: {
            duration,
            repeat: Infinity,
            ease: ['easeOut', 'easeInOut', 'easeIn', 'easeIn', 'easeIn'],
            times: [0, 0.22, 0.48, 0.6, 0.82, 1],
            delay,
          },
        },
      }}
    />
  );
}

function CursorDrop({ cursorPercent, activeState }) {
  const left = useTransform(cursorPercent, (percent) => `${percent}%`);
  return (
    <motion.span
      className="liquid-drop liquid-drop-cursor"
      style={{ left }}
      initial="initial"
      animate={activeState}
      variants={{
        initial: { y: 0, scale: 0, opacity: 0, transition: { duration: 0.18 } },
        hover: {
          y: [0, 5, 18, 32, 58, 82],
          scale: [0, 1.15, 1, 1, 0.85, 0],
          scaleX: [0.8, 1.35, 0.7, 1.12, 0.92, 0.55],
          scaleY: [0.8, 0.72, 1.55, 0.92, 1.08, 0.55],
          opacity: [0, 1, 1, 1, 0.85, 0],
          transition: {
            duration: 1.25,
            repeat: Infinity,
            ease: ['easeOut', 'easeInOut', 'easeIn', 'easeIn', 'easeIn'],
            times: [0, 0.22, 0.48, 0.6, 0.82, 1],
            delay: 0.1,
          },
        },
      }}
    />
  );
}
