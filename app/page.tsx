"use client";

import { useState, useCallback, useMemo } from "react";
import type { PetProfile, DietPlan, Meal } from "@/lib/types";
import { generateDietPlan, generateDailyMenu } from "@/lib/diet-calculator";
import HeroBanner from "@/components/sections/HeroBanner";
import PetInfoForm from "@/components/sections/PetInfoForm";
import DietDashboard from "@/components/sections/DietDashboard";
import DailyMenu from "@/components/sections/DailyMenu";
import WeeklyPlan from "@/components/sections/WeeklyPlan";
import SlowFeedSystem from "@/components/sections/SlowFeedSystem";
import ProductFeatures from "@/components/sections/ProductFeatures";
import ProductStructure from "@/components/sections/ProductStructure";
import RecipeCommunity from "@/components/sections/RecipeCommunity";
import PopularRecipes from "@/components/sections/PopularRecipes";
import KnowledgeBase from "@/components/sections/KnowledgeBase";
import UserCases from "@/components/sections/UserCases";
import PurchaseSection from "@/components/sections/PurchaseSection";

export default function HomePage() {
  const [dietPlan, setDietPlan] = useState<DietPlan | null>(null);
  const [dailyMenu, setDailyMenu] = useState<Meal[] | null>(null);

  const handlePetSubmit = useCallback((profile: PetProfile) => {
    const plan = generateDietPlan(profile);
    const menu = generateDailyMenu(profile, plan);
    setDietPlan(plan);
    setDailyMenu(menu);
  }, []);

  const totalCalories = useMemo(() => {
    if (!dailyMenu) return 0;
    return dailyMenu.reduce((sum, m) => sum + m.totalCalories, 0);
  }, [dailyMenu]);

  return (
    <>
      {/* Section 1: Hero Banner */}
      <HeroBanner />

      {/* Section 2: 宠物信息录入 */}
      <PetInfoForm onSubmit={handlePetSubmit} />

      {/* 如果已生成方案，展示后续模块 */}
      {dietPlan && dailyMenu && (
        <>
          {/* Section 3: AI饮食规划结果 */}
          <DietDashboard plan={dietPlan} />

          {/* Section 4: 今日菜单 */}
          <DailyMenu meals={dailyMenu} totalCalories={totalCalories} />
        </>
      )}

      {/* Section 5: 7日饮食计划 */}
      <WeeklyPlan />

      {/* Section 6: 慢食训练系统 */}
      <SlowFeedSystem />

      {/* Section 7: 产品功能介绍 */}
      <ProductFeatures />

      {/* Section 8: 产品结构拆解 */}
      <ProductStructure />

      {/* Section 9: 食谱分享社区 */}
      <RecipeCommunity />

      {/* Section 10: 热门健康食谱 */}
      <PopularRecipes />

      {/* Section 11: 饮食知识库 */}
      <KnowledgeBase />

      {/* Section 12: 用户案例 */}
      <UserCases />

      {/* Section 13: 产品购买 */}
      <PurchaseSection />
    </>
  );
}
