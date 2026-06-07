"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ParallaxImage from "@/components/ui/ParallaxImage";
import { productLayers } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const extraFeatures = [
  "折叠提手 — 方便携带外出使用",
  "收纳仓 — 可存放冻干和零食",
  "防尘盖板 — 保持干净卫生",
  "可拆卸设计 — 每层独立清洗",
];

export default function ProductStructure() {
  return (
    <SectionWrapper
      id="product-structure"
      title="产品结构拆解"
      description="三层模块化设计，满足不同阶段训练需求"
      maxWidth="wide"
      className="bg-white"
    >
      <div className="space-y-16">
        {productLayers.map((layer, i) => {
          const isEven = i % 2 === 0;

          return (
            <motion.div
              key={layer.name}
              initial={{ opacity: 0, x: isEven ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className={cn(
                "grid lg:grid-cols-2 gap-10 items-center",
                !isEven && "lg:flex-row-reverse"
              )}
            >
              {/* 图片区域 — 偶数行左侧，奇数行右侧 */}
              <div
                className={cn(
                  "flex justify-center",
                  isEven ? "lg:order-1" : "lg:order-2"
                )}
              >
                <ParallaxImage speed={0.2}>
                  <img
                    src={layer.image}
                    alt={layer.title}
                    className="w-[420px] h-[380px] object-contain rounded-3xl shadow-lg"
                  />
                </ParallaxImage>
              </div>

              {/* 文字区域 */}
              <div className={isEven ? "lg:order-2" : "lg:order-1"}>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: layer.color }}
                  >
                    {layer.name === "top" ? "3" : layer.name === "middle" ? "2" : "1"}
                  </div>
                  <h3 className="text-2xl font-bold text-[#1A1A1A]">
                    {layer.title}
                  </h3>
                </div>
                <p className="text-gray-500 leading-relaxed mb-6">
                  {layer.description}
                </p>

                {/* 附加特性 */}
                {layer.name === "bottom" && (
                  <div className="space-y-3 bg-[#FAFAFA] rounded-2xl p-5">
                    <p className="text-sm font-semibold text-[#1A1A1A] mb-2">
                      附加设计
                    </p>
                    {extraFeatures.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-3 text-sm text-gray-600"
                      >
                        <Check className="w-4 h-4 text-[#68C96B] flex-shrink-0" />
                        {feat}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
