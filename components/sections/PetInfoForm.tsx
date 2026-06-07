"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Cat,
  Dog,
  Sparkles,
  ChevronDown,
  Target,
  Activity,
  Heart,
  Scale,
  Stethoscope,
} from "lucide-react";
import type { PetProfile } from "@/lib/types";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { cn } from "@/lib/utils";

interface PetInfoFormProps {
  onSubmit: (profile: PetProfile) => void;
}

// 自定义 Select 组件
function SelectField({
  label,
  icon: Icon,
  value,
  onChange,
  options,
}: {
  label: string;
  icon: React.ElementType;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative">
      <label className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-2">
        <Icon className="w-4 h-4 text-[#FF9A3D]" />
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none px-4 py-3 pr-10 bg-white border border-gray-200 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#FF9A3D]/30 focus:border-[#FF9A3D] transition-all cursor-pointer"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );
}

export default function PetInfoForm({ onSubmit }: PetInfoFormProps) {
  const [profile, setProfile] = useState<PetProfile>({
    type: "dog",
    age: 24,
    weight: 6.2,
    neutered: true,
    activityLevel: "medium",
    healthGoal: "daily_health",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(profile);
    // 平滑滚动到仪表盘
    setTimeout(() => {
      document.querySelector("#diet-dashboard")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <SectionWrapper
      id="pet-form"
      title="为你的宠物生成专属饮食方案"
      description="填写以下信息，AI 将为你定制科学的饮食计划"
      maxWidth="narrow"
      className="bg-white"
    >
      <motion.form
        onSubmit={handleSubmit}
        className="bg-[#FAFAFA] rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* 宠物类型切换 */}
        <div className="flex gap-3 mb-8">
          {[
            { type: "dog" as const, label: "🐶 狗狗", icon: Dog },
            { type: "cat" as const, label: "🐱 猫咪", icon: Cat },
          ].map(({ type, label, icon: Icon }) => (
            <button
              key={type}
              type="button"
              onClick={() => setProfile((p) => ({ ...p, type }))}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-medium transition-all cursor-pointer",
                profile.type === type
                  ? "border-[#FF9A3D] bg-[#FFF4E6] text-[#FF9A3D] shadow-sm"
                  : "border-gray-200 bg-white text-gray-500 hover:border-gray-300"
              )}
            >
              <Icon className="w-5 h-5" />
              {label}
            </button>
          ))}
        </div>

        {/* 表单网格 */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          <SelectField
            label="年龄"
            icon={Heart}
            value={String(profile.age)}
            onChange={(v) => setProfile((p) => ({ ...p, age: Number(v) }))}
            options={[
              { value: "2", label: "2个月（幼年）" },
              { value: "4", label: "4个月（幼年）" },
              { value: "6", label: "6个月（少年）" },
              { value: "12", label: "1岁（青年）" },
              { value: "24", label: "2岁（成年）" },
              { value: "60", label: "5岁（中年）" },
              { value: "96", label: "8岁+（老年）" },
            ]}
          />

          <SelectField
            label="体重 (kg)"
            icon={Scale}
            value={String(profile.weight)}
            onChange={(v) => setProfile((p) => ({ ...p, weight: Number(v) }))}
            options={[
              { value: "2", label: "2kg" },
              { value: "3", label: "3kg" },
              { value: "4", label: "4kg" },
              { value: "5", label: "5kg" },
              { value: "6.2", label: "6.2kg" },
              { value: "8", label: "8kg" },
              { value: "10", label: "10kg" },
              { value: "15", label: "15kg" },
              { value: "25", label: "25kg" },
              { value: "35", label: "35kg+" },
            ]}
          />

          <SelectField
            label="是否绝育"
            icon={Stethoscope}
            value={String(profile.neutered)}
            onChange={(v) =>
              setProfile((p) => ({ ...p, neutered: v === "true" }))
            }
            options={[
              { value: "true", label: "已绝育" },
              { value: "false", label: "未绝育" },
            ]}
          />

          <SelectField
            label="活动量"
            icon={Activity}
            value={profile.activityLevel}
            onChange={(v) =>
              setProfile((p) => ({
                ...p,
                activityLevel: v as PetProfile["activityLevel"],
              }))
            }
            options={[
              { value: "low", label: "低 — 多数时间在睡觉" },
              { value: "medium", label: "中 — 每天散步/玩耍" },
              { value: "high", label: "高 — 精力充沛运动量大" },
            ]}
          />

          <SelectField
            label="健康目标"
            icon={Target}
            value={profile.healthGoal}
            onChange={(v) =>
              setProfile((p) => ({
                ...p,
                healthGoal: v as PetProfile["healthGoal"],
              }))
            }
            options={[
              { value: "daily_health", label: "🏥 日常健康维持" },
              { value: "lose_weight", label: "⚖️ 科学减重" },
              { value: "gain_weight", label: "💪 健康增重" },
              { value: "gut_health", label: "🫃 肠胃调理" },
              { value: "skin_and_coat", label: "✨ 美毛护肤" },
            ]}
          />

          {/* 提交按钮占位 */}
          <div className="hidden sm:block" />
        </div>

        {/* 提交按钮 */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 bg-[#FF9A3D] text-white font-semibold text-lg rounded-2xl hover:bg-orange-500 transition-all hover:shadow-xl hover:shadow-orange-200 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-5 h-5" />
          生成饮食方案
        </motion.button>
      </motion.form>
    </SectionWrapper>
  );
}
