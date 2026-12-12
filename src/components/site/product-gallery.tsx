"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ZoomIn } from "lucide-react";

const ease = [0.76, 0, 0.24, 1] as const;

/** Product image with a curtain reveal and, on mouse pointers, a zoom lens that follows the cursor. */
export function ProductGallery({
  src,
  alt,
  code,
}: {
  src: string;
  alt: string;
  code: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(false);
  const ox = useMotionValue(50);
  const oy = useMotionValue(50);
  const sx = useSpring(ox, { stiffness: 160, damping: 24 });
  const sy = useSpring(oy, { stiffness: 160, damping: 24 });
  const origin = useTransform([sx, sy], ([x, y]) => `${x}% ${y}%`);

  return (
    <motion.div
      ref={ref}
      className="group relative aspect-4/5 cursor-zoom-in overflow-hidden rounded-4xl bg-mist"
      initial={{ clipPath: "inset(12% 12% 12% 12% round 32px)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 32px)" }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, ease }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setZoom(true)}
      onPointerLeave={() => setZoom(false)}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        ox.set(((e.clientX - r.left) / r.width) * 100);
        oy.set(((e.clientY - r.top) / r.height) * 100);
      }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: origin }}
        initial={false}
        animate={{ scale: zoom ? 1.8 : 1 }}
        transition={{ duration: zoom ? 0.6 : 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </motion.div>

      <motion.span
        className="glass code absolute left-5 top-5 rounded-full px-4 py-2 font-medium"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: zoom ? 0 : 1, y: 0 }}
        transition={{ duration: 0.4, delay: zoom ? 0 : 0.2 }}
      >
        {code}
      </motion.span>
      <motion.span
        className="glass-dark absolute bottom-5 right-5 hidden items-center gap-2 rounded-full px-4 py-2 text-sm text-white hover-fine:flex"
        initial={false}
        animate={{ opacity: zoom ? 0 : 1, y: zoom ? 8 : 0 }}
        transition={{ duration: 0.3 }}
        aria-hidden="true"
      >
        <ZoomIn className="h-4 w-4" /> Hover to zoom
      </motion.span>
    </motion.div>
  );
}
