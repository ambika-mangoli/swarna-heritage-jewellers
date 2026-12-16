import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface EditorialRevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function EditorialReveal({
  children,
  delay = 0,
  yOffset = 26,
  className = "",
  ...rest
}: EditorialRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.8, delay, ease: LUXURY_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  onClick?: () => void;
}

/**
 * Hardware-accelerated 3D perspective tilt on hover/touch using Framer Motion springs.
 */
export function TiltCard3D({
  children,
  className = "",
  maxTilt = 8,
  glare = true,
  onClick,
}: TiltCard3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.8 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]), springConfig);
  const glareX = useSpring(useTransform(x, [-0.5, 0.5], ["10%", "90%"]), springConfig);
  const glareY = useSpring(useTransform(y, [-0.5, 0.5], ["10%", "90%"]), springConfig);
  const [hovered, setHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(Math.max(-0.5, Math.min(0.5, px)));
    y.set(Math.max(-0.5, Math.min(0.5, py)));
  };

  const handleLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="w-full h-full">
      <motion.div
        ref={ref}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handleLeave}
        onPointerCancel={handleLeave}
        onClick={onClick}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative w-full h-full will-change-transform ${className}`}
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle 280px at center, rgba(231, 203, 107, 0.22), rgba(212, 175, 55, 0) 70%)",
              left: glareX,
              top: glareY,
              transform: "translate(-50%, -50%)",
            }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute w-[360px] h-[360px] rounded-full z-10 mix-blend-screen"
          />
        )}
      </motion.div>
    </div>
  );
}
