"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Flame,
  Droplets,
  Utensils,
  Scale,
  Target,
  Clock,
} from "lucide-react";
import type { DietPlan } from "@/lib/types";
import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import CircularProgress from "@/components/ui/CircularProgress";

interface DietDashboardProps {
  plan: DietPlan;
}

const dataCards = [
  {
    key: "dailyCalories",
    label: "每日热量",
    unit: "kcal/天",
    icon: Flame,
    color: "#FF9A3D",
    bg: "bg-[#FFF4E6]",
  },
  {
    key: "dailyWater",
    label: "每日饮水",
    unit: "ml",
    icon: Droplets,
    color: "#7EC8E3",
    bg: "bg-blue-50",
  },
  {
    key: "feedingTimes",
    label: "建议喂食次数",
    unit: "次",
    icon: Utensils,
    color: "#68C96B",
    bg: "bg-green-50",
  },
  {
    key: "currentWeight",
    label: "当前体重",
    unit: "kg",
    icon: Scale,
    color: "#6B7280",
    bg: "bg-gray-50",
  },
  {
    key: "targetWeight",
    label: "目标体重",
    unit: "kg",
    icon: Target,
    color: "#FF9A3D",
    bg: "bg-[#FFF4E6]",
  },
  {
    key: "estimatedWeeks",
    label: "预计周期",
    unit: "周",
    icon: Clock,
    color: "#7EC8E3",
    bg: "bg-blue-50",
  },
];

export default function DietDashboard({ plan }: DietDashboardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <SectionWrapper
      id="diet-dashboard"
      title="AI 饮食规划结果"
      description="基于你的宠物信息，为你生成的专属饮食方案"
      maxWidth="wide"
      className="bg-[#FAFAFA]"
    >
      <div ref={ref}>
        {/* 数据卡片网格 */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {dataCards.map((card, i) => {
            const value = plan[card.key as keyof DietPlan] as number;
            const Icon = card.icon;

            return (
              <motion.div
                key={card.key}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div
                  className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center mb-3`}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: card.color }}
                  />
                </div>
                <div className="text-2xl font-bold text-[#1A1A1A]">
                  <AnimatedNumber value={value} />
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  {card.label}
                  <span className="ml-1 text-gray-300">{card.unit}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 进度环 + 营养比例 */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* 体重进度环 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col items-center"
          >
            <h3 className="text-lg font-semibold text-[#1A1A1A] mb-6">
              体重管理进度
            </h3>
            <div className="flex items-center justify-center gap-8">
              <CircularProgress
                value={
                  plan.targetWeight !== plan.currentWeight
                    ? (plan.currentWeight / plan.targetWeight) * 100 > 100
                      ? 100 -
                          ((plan.targetWeight / plan.currentWeight) * 100 - 100) /
                            2
                      : (plan.currentWeight / plan.targetWeight) * 100
                    : 100
                }
                size={160}
                strokeWidth={12}
                color="#FF9A3D"
                label="目标达成率"
              >
                <span className="text-3xl font-bold text-[#1A1A1A]">
                  <AnimatedNumber
                    value={
                      plan.targetWeight !== plan.currentWeight
                        ? Math.abs(
                            Math.round(
                              (1 -
                                plan.targetWeight / plan.currentWeight) *
                                100
                            )
                          )
                        : 0
                    }
                    suffix="%"
                  />
                </span>
                <span className="text-xs text-gray-400 mt-1">
                  {plan.targetWeight < plan.currentWeight ? "需减重" : "需增重"}
                </span>
              </CircularProgress>

              <div className="space-y-6">
                <div>
                  <div className="text-sm text-gray-400 mb-1">当前体重</div>
                  <div className="text-2xl font-bold text-[#1A1A1A]">
                    {plan.currentWeight}
                    <span className="text-sm font-normal text-gray-400 ml-1">
                      kg
                    </span>
                  </div>
                </div>
                <div className="w-px h-8 bg-gray-200" />
                <div>
                  <div className="text-sm text-gray-400 mb-1">目标体重</div>
                  <div className="text-2xl font-bold text-[#FF9A3D]">
                    {plan.targetWeight}
                    <span className="text-sm font-normal text-gray-400 ml-1">
                      kg
                    </span>
                  </div>
                </div>
                {plan.estimatedWeeks > 0 && (
                  <>
                    <div className="w-px h-8 bg-gray-200" />
                    <div>
                      <div className="text-sm text-gray-400 mb-1">
                        预计周期
                      </div>
                      <div className="text-2xl font-bold text-[#68C96B]">
                        {plan.estimatedWeeks}
                        <span className="text-sm font-normal text-gray-400 ml-1">
                          周
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>

          {/* 营养比例 环形进度 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
          >
            <h3 className="text-lg font-semibold text-[#1A1A1A] mb-6 text-center">
              营养比例分布
            </h3>
            <div className="flex items-center justify-center gap-6 flex-wrap">
              {[
                {
                  label: "蛋白质",
                  value: plan.macroRatio.protein,
                  color: "#FF9A3D",
                },
                {
                  label: "脂肪",
                  value: plan.macroRatio.fat,
                  color: "#7EC8E3",
                },
                {
                  label: "碳水",
                  value: plan.macroRatio.carbs,
                  color: "#68C96B",
                },
                {
                  label: "纤维",
                  value: plan.macroRatio.fiber,
                  color: "#D1D5DB",
                },
              ].map((macro) => (
                <CircularProgress
                  key={macro.label}
                  value={macro.value}
                  size={110}
                  strokeWidth={8}
                  color={macro.color}
                  label={macro.label}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
