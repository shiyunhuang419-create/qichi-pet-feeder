// ============================================================
// 宠物慢食盒 × AI饮食规划平台 — 饮食计算引擎
// ============================================================

import type { PetProfile, DietPlan, MacroRatio, Meal } from "./types";
import {
  ACTIVITY_MULTIPLIERS,
  GOAL_MULTIPLIERS,
  WATER_PER_KG,
  CAT_MACRO,
  DOG_MACRO,
} from "./constants";

/**
 * 计算 RER (Resting Energy Requirement)
 * 猫: RER = 70 * weight^0.75
 * 狗: RER = 70 * weight^0.75
 */
function calcRER(weight: number): number {
  return 70 * Math.pow(weight, 0.75);
}

/**
 * 计算 MER (Maintenance Energy Requirement) = RER * 活动系数 * 目标系数
 */
function calcMER(
  rer: number,
  activityLevel: string,
  healthGoal: string
): number {
  const activityMul =
    ACTIVITY_MULTIPLIERS[activityLevel] || ACTIVITY_MULTIPLIERS.medium;
  const goalMul = GOAL_MULTIPLIERS[healthGoal] || GOAL_MULTIPLIERS.daily_health;
  return Math.round(rer * activityMul * goalMul);
}

/**
 * 计算目标体重
 * 减肥: 当前体重 * 0.88
 * 增重: 当前体重 * 1.1
 * 其他: 不变
 */
function calcTargetWeight(
  currentWeight: number,
  healthGoal: string
): number {
  switch (healthGoal) {
    case "lose_weight":
      return Math.round(currentWeight * 0.88 * 10) / 10;
    case "gain_weight":
      return Math.round(currentWeight * 1.1 * 10) / 10;
    default:
      return currentWeight;
  }
}

/**
 * 计算预计到达目标体重的周期（周）
 * 健康减重: 每周约 0.5%-1% 体重
 * 健康增重: 每周约 0.5%-1% 体重
 */
function calcEstimatedWeeks(
  currentWeight: number,
  targetWeight: number,
  healthGoal: string
): number {
  if (healthGoal === "daily_health") return 0;
  const diff = Math.abs(currentWeight - targetWeight);
  const weeklyChange = currentWeight * 0.007; // 每周约 0.7%
  return Math.ceil(diff / weeklyChange);
}

/**
 * 计算喂食次数
 */
function calcFeedingTimes(
  petType: string,
  age: number
): number {
  if (age < 4) return petType === "cat" ? 4 : 4; // 幼年: 4次
  if (age < 12) return petType === "cat" ? 3 : 3; // 青少年: 3次
  return petType === "cat" ? 2 : 2; // 成年: 2次
}

/**
 * 根据宠物类型获取营养比例
 */
function getMacroRatio(petType: string): MacroRatio {
  return petType === "cat" ? CAT_MACRO : DOG_MACRO;
}

/**
 * 主计算函数：根据宠物档案生成完整饮食方案
 */
export function generateDietPlan(profile: PetProfile): DietPlan {
  const rer = calcRER(profile.weight);
  const dailyCalories = calcMER(
    rer,
    profile.activityLevel,
    profile.healthGoal
  );
  const dailyWater = Math.round(profile.weight * WATER_PER_KG);
  const feedingTimes = calcFeedingTimes(profile.type, profile.age);
  const targetWeight = calcTargetWeight(profile.weight, profile.healthGoal);
  const estimatedWeeks = calcEstimatedWeeks(
    profile.weight,
    targetWeight,
    profile.healthGoal
  );
  const macroRatio = getMacroRatio(profile.type);

  return {
    dailyCalories,
    dailyWater,
    feedingTimes,
    currentWeight: profile.weight,
    targetWeight,
    estimatedWeeks,
    macroRatio,
  };
}

/**
 * 根据饮食方案生成每日三餐菜单
 */
export function generateDailyMenu(
  profile: PetProfile,
  plan: DietPlan
): Meal[] {
  const isCat = profile.type === "cat";
  const baseBowl = isCat ? "主粮 15g" : "主粮 25g";
  const supplement = isCat ? "冻干鸡胸 5g" : "冻干鸡胸 8g";

  const baseBowlAmount = isCat ? 15 : 25;
  const breakfastItems = [
    { name: baseBowl, amount: baseBowlAmount },
    { name: supplement, amount: isCat ? 5 : 8 },
    { name: `饮水 ${Math.round(plan.dailyWater / 3)}ml`, amount: Math.round(plan.dailyWater / 3) },
  ];

  const lunchItems = [
    { name: baseBowl.replace("25g", "20g").replace("15g", "10g"), amount: baseBowlAmount - 5 },
    { name: isCat ? "南瓜泥 5g" : "南瓜泥 10g", amount: isCat ? 5 : 10 },
    { name: `饮水 ${Math.round(plan.dailyWater / 3)}ml`, amount: Math.round(plan.dailyWater / 3) },
  ];

  const dinnerItems = [
    { name: baseBowl, amount: baseBowlAmount },
    { name: isCat ? "冻干鹌鹑 5g" : "冻干鹌鹑 8g", amount: isCat ? 5 : 8 },
    { name: `饮水 ${Math.round(plan.dailyWater / 3)}ml`, amount: Math.round(plan.dailyWater / 3) },
  ];

  const mealCal = Math.round(plan.dailyCalories / 3);

  return [
    {
      name: "早餐",
      time: "07:00-08:00",
      icon: "Sun",
      items: breakfastItems,
      totalCalories: mealCal,
    },
    {
      name: "午餐",
      time: "12:00-13:00",
      icon: "SunDim",
      items: lunchItems,
      totalCalories: mealCal,
    },
    {
      name: "晚餐",
      time: "18:00-19:00",
      icon: "Moon",
      items: dinnerItems,
      totalCalories: plan.dailyCalories - mealCal * 2,
    },
  ];
}

/**
 * 获取推荐的慢食训练等级
 */
export function getRecommendedSlowFeedLevel(profile: PetProfile): number {
  if (profile.activityLevel === "high") return 3;
  if (profile.healthGoal === "lose_weight") return 2;
  if (profile.age < 6) return 1;
  return 2;
}
