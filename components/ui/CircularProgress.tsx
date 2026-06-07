"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface CircularProgressProps {
  value: number; // 0-100
  maxValue?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  bgColor?: string;
  label?: string;
  sublabel?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function CircularProgress({
  value,
  maxValue = 100,
  size = 140,
  strokeWidth = 10,
  color = "#FF9A3D",
  bgColor = "#F3F4F6",
  label,
  sublabel,
  className,
  children,
}: CircularProgressProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.min((value / maxValue) * 100, 100);
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div ref={ref} className={cn("flex flex-col items-center", className)}>
      <div className="relative" style={{ width: size, height: size }}>
        {/* 背景圆环 */}
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={bgColor}
            strokeWidth={strokeWidth}
          />
          {/* 进度圆环 */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={
              isInView
                ? { strokeDashoffset: offset }
                : { strokeDashoffset: circumference }
            }
            transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
        </svg>
        {/* 中间文字 */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {children || (
            <>
              <span className="text-2xl font-bold text-[#1A1A1A]">
                {Math.round(percentage)}%
              </span>
              {sublabel && (
                <span className="text-xs text-gray-400 mt-1">{sublabel}</span>
              )}
            </>
          )}
        </div>
      </div>
      {label && (
        <span className="text-sm text-gray-600 mt-3 font-medium">{label}</span>
      )}
    </div>
  );
}
