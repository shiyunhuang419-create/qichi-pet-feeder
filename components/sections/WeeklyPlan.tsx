"use client";

import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Flame, Users, Zap, ImageIcon } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { SLOW_FEED_COLORS } from "@/lib/constants";
import { weeklyPlan } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

function MealImage({ day, index }: { day: typeof weeklyPlan[0]; index: number }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const hasRealImage = !!day.image;

  if (!hasRealImage || error) {
    // 占位图 fallback
    const gradients = ["orange", "yellow", "blue", "green", "orange", "blue", "purple"];
    const gradient = gradients[index % gradients.length];
    return (
      <div
        className="w-full h-[180px] flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200"
      >
        <ImageIcon className="w-10 h-10 text-gray-300 mb-2" />
        <span className="text-sm text-gray-400">{day.name}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[180px] bg-gray-100">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-[#FF9A3D] border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      <img
        src={day.image}
        alt={day.name}
        className={cn(
          "w-full h-full object-cover transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0"
        )}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
      />
    </div>
  );
}

export default function WeeklyPlan() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <SectionWrapper
      id="weekly-plan"
      title="7日健康饮食计划"
      description="一周不重样，科学搭配营养均衡的每日餐食"
      maxWidth="wide"
      className="bg-[#FAFAFA]"
    >
      <div ref={ref}>
        {/* 横向滚动容器 */}
        <div className="flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide -mx-2 px-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {weeklyPlan.map((day, i) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="flex-shrink-0 w-[280px] snap-start bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all"
            >
              {/* 图片区 */}
              <div className="relative">
                <MealImage day={day} index={i} />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-[#1A1A1A]">
                  Day {day.day}
                </div>
              </div>

              {/* 卡片内容 */}
              <div className="p-5">
                <h3 className="font-bold text-lg text-[#1A1A1A] mb-2">
                  {day.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                  {day.description}
                </p>

                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-[#FF9A3D]" />
                    {day.calories} kcal
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-gray-400" />
                    {day.suitableFor}
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-400">推荐慢食等级</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3].map((lvl) => (
                      <div
                        key={lvl}
                        className={cn(
                          "w-2.5 h-2.5 rounded-full",
                          lvl <= day.slowFeedLevel
                            ? ""
                            : "bg-gray-200"
                        )}
                        style={
                          lvl <= day.slowFeedLevel
                            ? {
                                backgroundColor:
                                  SLOW_FEED_COLORS[
                                    lvl as keyof typeof SLOW_FEED_COLORS
                                  ].hex,
                              }
                            : undefined
                        }
                      />
                    ))}
                    <Zap className="w-3.5 h-3.5 ml-1 text-[#FF9A3D]" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 滚动提示 */}
        <p className="text-center text-xs text-gray-300 mt-4">
          ← 左右滑动查看更多 →
        </p>
      </div>
    </SectionWrapper>
  );
}
