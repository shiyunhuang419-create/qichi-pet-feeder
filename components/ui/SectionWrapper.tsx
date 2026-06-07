"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  title?: string;
  description?: string;
  className?: string;
  titleClassName?: string;
  /** 内容区最大宽度 */
  maxWidth?: "default" | "narrow" | "wide" | "full";
}

const maxWidthClasses = {
  default: "max-w-6xl",
  narrow: "max-w-4xl",
  wide: "max-w-7xl",
  full: "max-w-full",
};

export default function SectionWrapper({
  children,
  id,
  title,
  description,
  className,
  titleClassName,
  maxWidth = "default",
}: SectionWrapperProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "py-16 md:py-24 px-4 sm:px-6 lg:px-8",
        className
      )}
    >
      <motion.div
        className={cn("mx-auto", maxWidthClasses[maxWidth])}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {title && (
          <h2
            className={cn(
              "text-3xl md:text-4xl font-bold text-center mb-4 text-[#1A1A1A]",
              titleClassName
            )}
          >
            {title}
          </h2>
        )}
        {description && (
          <p className="text-center text-gray-500 text-lg mb-12 max-w-2xl mx-auto">
            {description}
          </p>
        )}
        {children}
      </motion.div>
    </section>
  );
}
