"use client";

import { motion } from "framer-motion";
import {
  Layers,
  Wrench,
  ShieldCheck,
  Droplets,
  Lock,
  Brain,
} from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { productFeatures } from "@/lib/mock-data";

const iconMap: Record<string, React.ElementType> = {
  Layers,
  Wrench,
  ShieldCheck,
  Droplets,
  Lock,
  Brain,
};

export default function ProductFeatures() {
  return (
    <SectionWrapper
      id="product-features"
      title="不仅是慢食盒"
      description="更是一套完整的饮食训练系统"
      maxWidth="wide"
      className="bg-[#FAFAFA]"
    >
      {/* 六宫格布局 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {productFeatures.map((feature, i) => {
          const Icon = iconMap[feature.icon] || Layers;

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 bg-[#FFF4E6] rounded-2xl flex items-center justify-center mb-4 group-hover:bg-[#FF9A3D] transition-colors">
                <Icon className="w-6 h-6 text-[#FF9A3D] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-[#1A1A1A] text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
