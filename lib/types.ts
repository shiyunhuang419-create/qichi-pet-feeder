// ============================================================
// 宠物慢食盒 × AI饮食规划平台 — 类型定义
// ============================================================

// 宠物基础档案
export interface PetProfile {
  type: "cat" | "dog";
  age: number; // 月
  weight: number; // kg
  neutered: boolean;
  activityLevel: "low" | "medium" | "high";
  healthGoal: "lose_weight" | "gain_weight" | "daily_health" | "gut_health" | "skin_and_coat";
  breed?: string;
}

// 饮食规划结果
export interface DietPlan {
  dailyCalories: number;
  dailyWater: number; // ml
  feedingTimes: number;
  currentWeight: number;
  targetWeight: number;
  estimatedWeeks: number;
  macroRatio: MacroRatio;
}

export interface MacroRatio {
  protein: number; // %
  fat: number;
  carbs: number;
  fiber: number;
}

// 单餐菜单
export interface Meal {
  name: string;
  items: MealItem[];
  totalCalories: number;
  time: string;
  icon: string;
}

export interface MealItem {
  name: string;
  amount: number; // g
  calories?: number;
}

// 7日饮食计划中的一天
export interface DayPlan {
  day: number;
  name: string;
  description: string;
  calories: number;
  suitableFor: string;
  slowFeedLevel: 1 | 2 | 3;
  image: string;
}

// 慢食训练等级
export interface SlowFeedLevel {
  level: 1 | 2 | 3;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  benefits: string[];
  recommendedFoods: string[];
  colorHex: string;
  colorName: string;
}

// 产品功能
export interface ProductFeature {
  icon: string;
  title: string;
  description: string;
}

// 产品结构层
export interface ProductLayer {
  name: string;
  title: string;
  description: string;
  color: string;
  image: string;
}

// 社区帖子
export interface CommunityPost {
  id: string;
  petName: string;
  petBreed: string;
  petAvatar: string;
  petPhoto: string;
  menu: string[];
  likes: number;
  comments: number;
  liked: boolean;
}

// 食谱
export interface Recipe {
  id: string;
  name: string;
  image: string;
  calories: number;
  difficulty: "easy" | "medium" | "hard";
  suitableFor: string;
  slowFeedLevel: 1 | 2 | 3;
  description: string;
}

// 知识文章
export interface KnowledgeArticle {
  id: string;
  title: string;
  summary: string;
  readTime: number; // 分钟
  tags: string[];
  image: string;
}

// 用户案例
export interface UserCase {
  id: string;
  petName: string;
  petBreed: string;
  petType: "cat" | "dog";
  metric: string;
  before: string;
  after: string;
  improvement: string;
  description: string;
  image: string;
}

// 产品套餐
export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  features: string[];
  levels: string;
  highlighted: boolean;
  badge?: string;
}

// ============================================================
// API 接口类型（预留，后续对接后端使用）
// ============================================================

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export interface DietPlanRequest {
  petProfile: PetProfile;
}

export interface DietPlanResponse {
  plan: DietPlan;
  dailyMenu: Meal[];
  weeklyPlan: DayPlan[];
  slowFeedLevel: number;
}

export interface GenerateMenuRequest {
  petProfile: PetProfile;
  plan: DietPlan;
  date: string;
}

export interface GenerateMenuResponse {
  meals: Meal[];
  totalCalories: number;
}
