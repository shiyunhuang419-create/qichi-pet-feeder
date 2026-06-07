"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingDown, ArrowRight } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import { userCases } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function UserCases() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <SectionWrapper
      id="cases"
      title="真实改善案例"
      description="看看慢食训练和科学饮食规划为这些毛孩子带来的变化"
      maxWidth="wide"
      className="bg-white"
    >
      <div ref={ref} className="space-y-10">
        {userCases.map((userCase, i) => {
          const isEven = i % 2 === 0;

          return (
            <motion.div
              key={userCase.id}
              initial={{ opacity: 0, x: isEven ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className={cn(
                "bg-gradient-to-br from-white to-[#FAFAFA] rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100",
                "grid lg:grid-cols-2 gap-8 items-center"
              )}
            >
              {/* 文字区 */}
              <div className={isEven ? "lg:order-1" : "lg:order-2"}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#FFF4E6] rounded-2xl flex items-center justify-center text-2xl">
                    {userCase.petType === "cat" ? "🐱" : "🐶"}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#1A1A1A]">
                      {userCase.petName}
                    </h3>
                    <p className="text-sm text-gray-400">{userCase.petBreed}</p>
                  </div>
                </div>

                <p className="text-gray-500 leading-relaxed mb-6">
                  {userCase.description}
                </p>

                <div className="flex items-center gap-2 text-sm text-[#68C96B] font-medium mb-6">
                  <TrendingDown className="w-4 h-4" />
                  {userCase.improvement}
                </div>
              </div>

              {/* 数据对比区 */}
              <div className={isEven ? "lg:order-2" : "lg:order-1"}>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="text-sm text-gray-400 mb-4 text-center">
                    {userCase.metric}
                  </div>

                  {/* 数据对比 */}
                  <div className="flex items-center justify-center gap-6 md:gap-12">
                    {/* 改善前 */}
                    <div className="text-center">
                      <div className="text-xs text-gray-400 mb-2">改善前</div>
                      <div className="text-2xl md:text-3xl font-bold text-gray-400 line-through">
                        {userCase.before}
                      </div>
                    </div>

                    {/* 箭头 */}
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-[#68C96B]/10 rounded-full flex items-center justify-center mb-1">
                        <ArrowRight className="w-5 h-5 text-[#68C96B]" />
                      </div>
                      {isInView && (
                        <motion.div
                          className="bg-[#68C96B] h-1 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ delay: 0.8, duration: 1 }}
                        />
                      )}
                    </div>

                    {/* 改善后 */}
                    <div className="text-center">
                      <div className="text-xs text-[#68C96B] mb-2 font-medium">
                        改善后
                      </div>
                      <div className="text-2xl md:text-3xl font-bold text-[#68C96B]">
                        {userCase.after}
                      </div>
                    </div>
                  </div>

                  {/* 简单柱状图模拟 */}
                  <div className="mt-8 grid grid-cols-2 gap-6">
                    {[
                      {
                        label: "改善前",
                        value: 0.2,
                        color: "bg-gray-300",
                      },
                      {
                        label: "改善后",
                        value: 0.85,
                        color: "bg-[#68C96B]",
                      },
                    ].map((bar) => (
                      <div key={bar.label} className="text-center">
                        <div className="h-24 bg-gray-100 rounded-xl relative overflow-hidden">
                          <motion.div
                            className={cn(
                              "absolute bottom-0 left-0 right-0 rounded-b-xl",
                              bar.color
                            )}
                            initial={{ height: 0 }}
                            animate={
                              isInView
                                ? { height: `${bar.value * 100}%` }
                                : { height: 0 }
                            }
                            transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
                          />
                        </div>
                        <span className="text-xs text-gray-400 mt-2 block">
                          {bar.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
