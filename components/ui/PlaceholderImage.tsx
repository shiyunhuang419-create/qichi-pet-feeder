"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Cat, Dog, Utensils, ImageIcon } from "lucide-react";

interface PlaceholderImageProps {
  width?: number;
  height?: number;
  className?: string;
  icon?: "cat" | "dog" | "bowl" | "generic";
  label?: string;
  rounded?: number;
  shadow?: boolean;
  animate?: boolean;
  gradient?: string;
}

const icons = {
  cat: Cat,
  dog: Dog,
  bowl: Utensils,
  generic: ImageIcon,
};

const gradientMap: Record<string, string> = {
  orange: "from-orange-100 to-orange-200",
  blue: "from-blue-100 to-blue-200",
  green: "from-green-100 to-green-200",
  yellow: "from-yellow-100 to-yellow-200",
  purple: "from-purple-100 to-purple-200",
  pink: "from-pink-100 to-pink-200",
};

export default function PlaceholderImage({
  width = 400,
  height = 400,
  className,
  icon = "generic",
  label,
  rounded = 24,
  shadow = true,
  animate = false,
  gradient = "orange",
}: PlaceholderImageProps) {
  const Icon = icons[icon];
  const gradientClass = gradientMap[gradient] || gradientMap.orange;

  const content = (
    <div
      className={cn(
        "flex flex-col items-center justify-center bg-gradient-to-br",
        gradientClass,
        shadow && "shadow-lg",
        className
      )}
      style={{
        width,
        height,
        borderRadius: rounded,
        aspectRatio: width / height,
      }}
    >
      <Icon className="w-16 h-16 text-[#FF9A3D] mb-3" strokeWidth={1.5} />
      {label && (
        <span className="text-sm text-gray-500 font-medium">{label}</span>
      )}
    </div>
  );

  if (animate) {
    return (
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
