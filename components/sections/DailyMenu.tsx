"use client";

import { motion } from "framer-motion";
import { Sun, Moon, Coffee, Flame, PieChart } from "lucide-react";
import type { Meal } from "@/lib/types";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { cn } from "@/lib/utils";

interface DailyMenuProps {
  meals: Meal[];
  totalCalories: number;
}

const mealIcons: Record<string, React.ElementType> = {
  Sun,
  SunDim: Coffee,
  Moon,
};

const mealColors: Record<string, string> = {
  "早餐": "from-amber-400 to-orange-400",
  "午餐": "from-green-400 to-emerald-400",
  "晚餐": "from-blue-400 to-indigo-400",
};

const mealBgColors: Record<string, string> = {
  "早餐": "bg-amber-50",
  "午餐": "bg-green-50",
  "晚餐": "bg-blue-50",
};

export default function DailyMenu({ meals, totalCalories }: DailyMenuProps) {
  return (
    <SectionWrapper
      id="daily-menu"
      title="今日推荐菜单"
      description="基于你的宠物档案和饮食方案，为你安排的每日三餐"
      maxWidth="wide"
      className="bg-white"
    >
      {/* 三列卡片 */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {meals.map((meal, i) => {
          const Icon = mealIcons[meal.icon] || Coffee;
          const gradient = mealColors[meal.name] || "from-gray-400 to-gray-500";
          const bg = mealBgColors[meal.name] || "bg-gray-50";

          return (
            <motion.div
              key={meal.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all"
            >
              {/* 顶部渐变条 */}
              <div
                className={cn(
                  "h-2 bg-gradient-to-r",
                  gradient
                )}
              />

              <div className="p-6">
                {/* 标题行 */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", bg)}>
                      <Icon className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1A1A1A] text-lg">
                        {meal.name}
                      </h3>
                      <span className="text-xs text-gray-400">
                        {meal.time}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 食物列表 */}
                <div className="space-y-3 mb-5">
                  {meal.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between py-2.5 px-4 bg-gray-50 rounded-xl"
                    >
                      <span className="text-sm text-gray-700">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>

                {/* 热量 */}
                <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                  <Flame className="w-4 h-4 text-[#FF9A3D]" />
                  <span className="text-sm text-gray-500">热量</span>
                  <span className="ml-auto font-bold text-[#1A1A1A]">
                    {meal.totalCalories} kcal
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 底部总结 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="bg-gradient-to-r from-[#FFF4E6] to-white rounded-3xl p-6 md:p-8 border border-orange-100"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#FF9A3D] rounded-2xl flex items-center justify-center">
              <Flame className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-sm text-gray-500">今日总热量</div>
              <div className="text-3xl font-bold text-[#1A1A1A]">
                {totalCalories}{" "}
                <span className="text-base font-normal text-gray-400">
                  kcal
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {[
              { label: "蛋白质", pct: "40%", color: "#FF9A3D" },
              { label: "脂肪", pct: "25%", color: "#7EC8E3" },
              { label: "碳水", pct: "25%", color: "#68C96B" },
              { label: "纤维", pct: "10%", color: "#D1D5DB" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div
                  className="w-3 h-3 rounded-full mx-auto mb-1"
                  style={{ backgroundColor: item.color }}
                />
                <div className="text-xs text-gray-400">{item.label}</div>
                <div className="text-sm font-semibold text-[#1A1A1A]">
                  {item.pct}
                </div>
              </div>
            ))}
            <PieChart className="w-5 h-5 text-gray-300" />
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
