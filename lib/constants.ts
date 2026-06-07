// ============================================================
// 宠物慢食盒 × AI饮食规划平台 — 常量定义
// ============================================================

import type { MacroRatio } from "./types";

// 品牌色
export const COLORS = {
  primary: "#FF9A3D",
  primaryLight: "#FFF4E6",
  darkText: "#1A1A1A",
  background: "#FAFAFA",
  success: "#68C96B",
  techBlue: "#7EC8E3",
  white: "#FFFFFF",
  gray50: "#F9FAFB",
  gray100: "#F3F4F6",
  gray200: "#E5E7EB",
  gray300: "#D1D5DB",
  gray400: "#9CA3AF",
  gray500: "#6B7280",
  gray600: "#4B5563",
  gray700: "#374151",
  gray800: "#1F2937",
  gray900: "#111827",
} as const;

// 宠物品种数据
export const CAT_BREEDS = [
  "英短",
  "美短",
  "布偶",
  "暹罗",
  "橘猫",
  "缅因猫",
  "波斯猫",
  "折耳猫",
  "其他品种",
] as const;

export const DOG_BREEDS = [
  "柯基",
  "金毛",
  "拉布拉多",
  "泰迪",
  "柴犬",
  "哈士奇",
  "边境牧羊犬",
  "法斗",
  "比熊",
  "其他品种",
] as const;

// 活动水平系数 (RER multiplier)
export const ACTIVITY_MULTIPLIERS: Record<string, number> = {
  low: 1.2,
  medium: 1.4,
  high: 1.8,
};

// 健康目标热量调整
export const GOAL_MULTIPLIERS: Record<string, number> = {
  lose_weight: 0.8,
  gain_weight: 1.2,
  daily_health: 1.0,
  gut_health: 1.0,
  skin_and_coat: 1.05,
};

// 饮水建议 (ml per kg)
export const WATER_PER_KG = 50;

// 默认营养比例 (猫) — 猫是专性食肉动物
export const CAT_MACRO: MacroRatio = {
  protein: 50,
  fat: 30,
  carbs: 10,
  fiber: 10,
};

// 默认营养比例 (狗)
export const DOG_MACRO: MacroRatio = {
  protein: 35,
  fat: 25,
  carbs: 30,
  fiber: 10,
};

// 导航链接
export const NAV_LINKS = [
  { label: "饮食规划", href: "#diet-plan" },
  { label: "慢食训练", href: "#slow-feed" },
  { label: "产品介绍", href: "#product" },
  { label: "食谱社区", href: "#community" },
  { label: "知识库", href: "#knowledge" },
  { label: "购买", href: "#purchase" },
] as const;

// 慢食等级色
export const SLOW_FEED_COLORS = {
  1: { hex: "#FFD93D", name: "暖黄" },
  2: { hex: "#68C96B", name: "翠绿" },
  3: { hex: "#7EC8E3", name: "科技蓝" },
} as const;

// 动画常量
export const ANIMATION = {
  floatDuration: 3,
  fadeUpDistance: 60,
  staggerChildren: 0.1,
  countUpDuration: 2,
} as const;
