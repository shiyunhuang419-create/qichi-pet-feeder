"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { slowFeedLevels } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function SlowFeedSystem() {
  return (
    <SectionWrapper
      id="slow-feed"
      title="渐进式慢食训练系统"
      description="三层结构设计，从初级到高级，循序渐进培养宠物健康进食习惯"
      maxWidth="wide"
      className="bg-white"
    >
      <div className="grid lg:grid-cols-3 gap-6">
        {slowFeedLevels.map((level, i) => (
          <motion.div
            key={level.level}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.5 }}
            whileHover={{
              y: -12,
              scale: 1.03,
              boxShadow:
                "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
            }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:border-[#FF9A3D]/30 transition-all group cursor-pointer"
          >
            {/* 渐变色顶部 */}
            <div
              className={cn("h-32 bg-gradient-to-br relative", level.color)}
            >
              {/* 等级标签 */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-bold text-[#1A1A1A]">
                Level {level.level}
              </div>
              {/* 产品示意 */}
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
                <PlaceholderImage
                  width={96}
                  height={96}
                  icon="bowl"
                  gradient={
                    level.level === 1
                      ? "yellow"
                      : level.level === 2
                        ? "green"
                        : "blue"
                  }
                  rounded={24}
                  shadow
                />
              </div>
            </div>

            {/* 内容区 */}
            <div className="pt-16 p-6">
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">
                {level.title}
              </h3>
              <p className="text-sm text-gray-400 mb-4">{level.subtitle}</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                {level.description}
              </p>

              {/* 好处列表 */}
              <div className="space-y-2 mb-6">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                  训练效果
                </p>
                {level.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-2 text-sm text-gray-600"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#68C96B] flex-shrink-0" />
                    {benefit}
                  </div>
                ))}
              </div>

              {/* 推荐搭配 */}
              <div className="pt-4 border-t border-gray-100">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                  推荐搭配
                </p>
                <div className="flex flex-wrap gap-2">
                  {level.recommendedFoods.map((food) => (
                    <span
                      key={food}
                      className="px-3 py-1.5 bg-[#FFF4E6] text-[#FF9A3D] text-xs font-medium rounded-full"
                    >
                      {food}
                    </span>
                  ))}
                </div>
              </div>

              {/* 查看更多 */}
              <button className="mt-6 w-full flex items-center justify-center gap-2 py-3 text-sm font-medium text-[#FF9A3D] bg-[#FFF4E6] rounded-xl hover:bg-[#FF9A3D] hover:text-white transition-all cursor-pointer">
                了解详情
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
