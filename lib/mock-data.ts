// ============================================================
// 宠物慢食盒 × AI饮食规划平台 — 模拟数据
// ============================================================

import type {
  DayPlan,
  SlowFeedLevel,
  ProductFeature,
  ProductLayer,
  CommunityPost,
  Recipe,
  KnowledgeArticle,
  UserCase,
  PricingPlan,
} from "./types";

// ========================
// 7日饮食计划
// ========================
export const weeklyPlan: DayPlan[] = [
  {
    day: 1,
    name: "鸡肉营养餐",
    description: "低脂高蛋白，适合日常喂养",
    calories: 320,
    suitableFor: "全阶段猫狗",
    slowFeedLevel: 1,
    image: "/images/七日健康饮食计划/鸡肉营养餐.jpg",
  },
  {
    day: 2,
    name: "三文鱼护毛餐",
    description: "富含Omega-3，养护毛发",
    calories: 340,
    suitableFor: "毛发干燥、掉毛严重",
    slowFeedLevel: 2,
    image: "/images/七日健康饮食计划/三文鱼护毛餐.jpg",
  },
  {
    day: 3,
    name: "鸭肉配方餐",
    description: "清热降火，低敏配方",
    calories: 310,
    suitableFor: "泪痕严重、易上火",
    slowFeedLevel: 1,
    image: "/images/七日健康饮食计划/鸭肉配方餐.jpg",
  },
  {
    day: 4,
    name: "牛肉能量餐",
    description: "高蛋白高能量，活力之选",
    calories: 360,
    suitableFor: "活跃型、工作犬",
    slowFeedLevel: 3,
    image: "/images/七日健康饮食计划/牛肉能量餐.jpg",
  },
  {
    day: 5,
    name: "兔肉低敏餐",
    description: "新型蛋白源，肠胃友好",
    calories: 300,
    suitableFor: "肠胃敏感、过敏体质",
    slowFeedLevel: 1,
    image: "/images/七日健康饮食计划/兔肉低敏.jpg",
  },
  {
    day: 6,
    name: "鸡肉南瓜餐",
    description: "膳食纤维丰富，助消化",
    calories: 330,
    suitableFor: "软便、消化不良",
    slowFeedLevel: 2,
    image: "",
  },
  {
    day: 7,
    name: "综合营养餐",
    description: "多种肉源搭配，全面均衡",
    calories: 350,
    suitableFor: "全阶段猫狗",
    slowFeedLevel: 3,
    image: "",
  },
];

// ========================
// 慢食训练系统
// ========================
export const slowFeedLevels: SlowFeedLevel[] = [
  {
    level: 1,
    title: "初级训练",
    subtitle: "底盆慢食区",
    description:
      "细微颗粒结构增加食物摩擦，让宠物需要更多时间才能吃到食物，自然降低进食速度 20%-30%。适合幼猫幼犬和初次体验慢食的宠物。",
    color: "from-yellow-400 to-orange-400",
    benefits: ["降低进食速度", "预防呛咳", "培养耐心"],
    recommendedFoods: ["主粮", "冻干", "小颗粒零食"],
    colorHex: "#FFD93D",
    colorName: "暖黄",
  },
  {
    level: 2,
    title: "中级训练",
    subtitle: "旋转探索层",
    description:
      "旋转花盘设计需要宠物用爪子拨动和鼻子推动才能逐一获取食物，训练嗅闻能力和前肢协调性，增加进食过程中的探索乐趣。",
    color: "from-green-400 to-emerald-500",
    benefits: ["嗅闻训练", "前肢协调", "延迟满足"],
    recommendedFoods: ["冻干", "零食", "奖励粮"],
    colorHex: "#68C96B",
    colorName: "翠绿",
  },
  {
    level: 3,
    title: "高级训练",
    subtitle: "推拉解谜层",
    description:
      "推拉解谜玩法需要宠物先推开盖板，再拨动转盘才能获取食物，大幅延长进食时间并增加人宠互动乐趣。适合精力旺盛或进食过快的宠物。",
    color: "from-blue-400 to-cyan-500",
    benefits: ["解谜互动", "延长进食", "智力开发"],
    recommendedFoods: ["高价值零食", "冻干奖励", "互动训练粮"],
    colorHex: "#7EC8E3",
    colorName: "科技蓝",
  },
];

// ========================
// 产品功能介绍
// ========================
export const productFeatures: ProductFeature[] = [
  {
    icon: "Layers",
    title: "三层难度系统",
    description:
      "从初级慢食到高级解谜，适配不同年龄段和进食速度的宠物渐进训练。",
  },
  {
    icon: "Wrench",
    title: "可拆卸结构",
    description:
      "每层独立可拆，根据训练进度自由组合，一层满足多种训练需求。",
  },
  {
    icon: "ShieldCheck",
    title: "食品级安全材质",
    description:
      "采用食品级PP+TPE材质，无毒无味，通过SGS安全检测，安心使用。",
  },
  {
    icon: "Droplets",
    title: "易清洗设计",
    description:
      "所有部件均可水洗，支持洗碗机清洗，日常维护简单方便。",
  },
  {
    icon: "Lock",
    title: "防撒粮结构",
    description:
      "巧妙的高围栏和防溢出设计，即使激烈拨动也不会把粮食撒得到处都是。",
  },
  {
    icon: "Brain",
    title: "益智互动训练",
    description:
      "不只是慢食，更是益智玩具。激发宠物的探索本能，提升进食幸福感。",
  },
];

// ========================
// 产品结构层
// ========================
export const productLayers: ProductLayer[] = [
  {
    name: "top",
    title: "高级推拉谜题层",
    description:
      "顶部推拉盖板设计，需要宠物先用鼻子或爪子推开盖板，才能触及下方食物。模拟野外觅食中的翻找行为，大幅延长进食时间，同时训练宠物的耐心和解决问题的能力。",
    color: "#7EC8E3",
    image: "/images/产品结构拆解/高级推拉谜题层.png",
  },
  {
    name: "middle",
    title: "旋转探索训练层",
    description:
      "旋转花盘分为多个食格，宠物需要手动拨动转盘才能逐一获取食物。训练嗅闻定位能力和前肢灵活性，增加进食过程中的探索乐趣，让每一餐都变成游戏。",
    color: "#68C96B",
    image: "/images/产品结构拆解/旋转探索训练层.png",
  },
  {
    name: "bottom",
    title: "基础慢食训练层",
    description:
      "底盆采用微凸颗粒纹理设计，在宠物进食时增加食物与碗面的摩擦力，自然放慢进食速度。适合初次使用慢食碗的宠物，从基础开始建立良好的进食节奏。",
    color: "#FFD93D",
    image: "/images/产品结构拆解/基础慢食训练层.png",
  },
];

// ========================
// 社区帖子
// ========================
export const communityPosts: CommunityPost[] = [
  {
    id: "1",
    petName: "豆包",
    petBreed: "英短猫",
    petAvatar: "",
    petPhoto: "/images/今日开饭啦/豆包.jpg",
    menu: ["鸡胸肉", "冻干鹌鹑", "益生菌"],
    likes: 128,
    comments: 32,
    liked: false,
  },
  {
    id: "2",
    petName: "奶糖",
    petBreed: "柯基犬",
    petAvatar: "",
    petPhoto: "/images/今日开饭啦/奶糖.jpg",
    menu: ["牛肉粒", "主粮", "南瓜泥"],
    likes: 96,
    comments: 18,
    liked: false,
  },
  {
    id: "3",
    petName: "团子",
    petBreed: "布偶猫",
    petAvatar: "",
    petPhoto: "/images/今日开饭啦/团子.jpg",
    menu: ["三文鱼", "冻干鸡胸", "猫草粉"],
    likes: 215,
    comments: 47,
    liked: false,
  },
  {
    id: "4",
    petName: "旺财",
    petBreed: "金毛犬",
    petAvatar: "",
    petPhoto: "/images/今日开饭啦/旺财.jpg",
    menu: ["鸡胸肉", "胡萝卜", "蓝莓"],
    likes: 189,
    comments: 28,
    liked: false,
  },
  {
    id: "5",
    petName: "咪咪",
    petBreed: "橘猫",
    petAvatar: "",
    petPhoto: "/images/今日开饭啦/咪咪.jpg",
    menu: ["鸡胸肉", "南瓜碗", "益生菌"],
    likes: 312,
    comments: 56,
    liked: false,
  },
  {
    id: "6",
    petName: "小宝",
    petBreed: "泰迪犬",
    petAvatar: "",
    petPhoto: "/images/今日开饭啦/小宝.jpg",
    menu: ["冻干牛肉", "西兰花", "鱼油"],
    likes: 78,
    comments: 12,
    liked: false,
  },
  {
    id: "7",
    petName: "皮蛋",
    petBreed: "柴犬",
    petAvatar: "",
    petPhoto: "/images/今日开饭啦/皮蛋.jpg",
    menu: ["鸡胸肉", "主粮", "苹果泥"],
    likes: 256,
    comments: 41,
    liked: false,
  },
  {
    id: "8",
    petName: "雪球",
    petBreed: "比熊犬",
    petAvatar: "",
    petPhoto: "/images/今日开饭啦/雪球.jpg",
    menu: ["三文鱼", "冻干鸡胸", "益生菌"],
    likes: 143,
    comments: 22,
    liked: false,
  },
];

// ========================
// 热门食谱
// ========================
export const popularRecipes: Recipe[] = [
  {
    id: "r1",
    name: "鸡胸肉南瓜碗",
    image: "/images/热门健康食谱/鸡胸肉南瓜碗.jpg",
    calories: 250,
    difficulty: "easy",
    suitableFor: "全阶段猫狗",
    slowFeedLevel: 1,
    description: "低脂鸡胸肉搭配膳食纤维丰富的南瓜，帮助消化",
  },
  {
    id: "r2",
    name: "三文鱼护毛餐",
    image: "/images/热门健康食谱/三文鱼护毛餐.jpg",
    calories: 280,
    difficulty: "medium",
    suitableFor: "毛发干燥、掉毛严重",
    slowFeedLevel: 2,
    description: "新鲜三文鱼搭配亚麻籽油，Omega-3 丰富",
  },
  {
    id: "r3",
    name: "低脂减肥餐",
    image: "/images/热门健康食谱/低脂减肥餐.jpg",
    calories: 180,
    difficulty: "easy",
    suitableFor: "超重/肥胖宠物",
    slowFeedLevel: 2,
    description: "高蛋白低脂肪，控制热量同时保证饱腹感",
  },
  {
    id: "r4",
    name: "高蛋白增肌餐",
    image: "/images/热门健康食谱/高蛋白增肌餐.jpg",
    calories: 350,
    difficulty: "medium",
    suitableFor: "活跃型犬、工作犬",
    slowFeedLevel: 3,
    description: "牛肉搭配鸡蛋和藜麦，为活跃犬提供持久能量",
  },
  {
    id: "r5",
    name: "肠胃修复餐",
    image: "/images/热门健康食谱/肠胃修复餐.jpg",
    calories: 220,
    difficulty: "easy",
    suitableFor: "肠胃敏感、软便",
    slowFeedLevel: 1,
    description: "鸭肉低敏配方，特别添加益生元和滑榆树皮粉",
  },
];

// ========================
// 知识库
// ========================
export const knowledgeArticles: KnowledgeArticle[] = [
  {
    id: "k1",
    title: "猫咪一天吃几顿最科学？",
    summary:
      "猫咪是少食多餐的动物，在野外每天捕食 8-10 次。家养猫咪每天 2-4 顿最合适，具体要看年龄和健康状况...",
    readTime: 5,
    tags: ["猫咪", "基础营养", "喂食频率"],
    image: "/images/宠物饮食知识库/猫咪一天吃几顿最科学？.jpg",
  },
  {
    id: "k2",
    title: "狗狗吃太快怎么办？5个有效方法",
    summary:
      "狗狗吃太快不仅容易呛到，还可能导致胃扭转等危险疾病。慢食碗、分次喂食、增加进食难度都是有效方法...",
    readTime: 7,
    tags: ["狗狗", "慢食训练", "健康"],
    image: "/images/宠物饮食知识库/狗狗吃太快怎么办？5个有效方法.jpg",
  },
  {
    id: "k3",
    title: "宠物肥胖如何科学减重？",
    summary:
      "宠物肥胖已成为最常见的健康问题之一。科学的减重计划需要从热量控制、食物选择和运动量三个方面入手...",
    readTime: 10,
    tags: ["减肥", "健康管理", "热量控制"],
    image: "/images/宠物饮食知识库/宠物肥胖如何科学减重？.jpg",
  },
  {
    id: "k4",
    title: "慢食盒真的有用吗？兽医这样说",
    summary:
      "多位兽医分享慢食碗对宠物健康的好处：不仅降速进食，还能提供精神刺激和减少无聊行为...",
    readTime: 6,
    tags: ["慢食盒", "兽医建议", "行为训练"],
    image: "/images/宠物饮食知识库/慢食盒真的有用吗？兽医这样说.jpg",
  },
  {
    id: "k5",
    title: "冻干应该怎么喂？新手避坑指南",
    summary:
      "冻干作为高蛋白零食越来越受欢迎，但不同品牌和肉类的喂食量差异大。初次喂冻干需要注意的营养搭配和喂食量...",
    readTime: 8,
    tags: ["冻干", "零食", "营养搭配"],
    image: "/images/宠物饮食知识库/冻干应该怎么喂？新手避坑指南.jpg",
  },
];

// ========================
// 用户案例
// ========================
export const userCases: UserCase[] = [
  {
    id: "u1",
    petName: "大胖",
    petBreed: "英短橘猫",
    petType: "cat",
    metric: "进食时间",
    before: "40秒",
    after: "6分钟",
    improvement: "提升了 8 倍",
    description:
      "大胖是一只橘猫，从小吃饭就风卷残云，40秒就能消灭一碗猫粮。使用慢食盒后，进食时间延长到了 6 分钟，体重也慢慢下来了。",
    image: "",
  },
  {
    id: "u2",
    petName: "乐乐",
    petBreed: "柯基犬",
    petType: "dog",
    metric: "呕吐频率",
    before: "每周4次",
    after: "每周0-1次",
    improvement: "减少了 75%",
    description:
      "乐乐吃饭太快，几乎每次吃完都会干呕甚至吐粮。用了慢食盒两个月后，情况明显改善，现在几乎不吐了。",
    image: "",
  },
];

// ========================
// 产品套餐
// ========================
export const pricingPlans: PricingPlan[] = [
  {
    id: "basic",
    name: "基础版",
    price: 59,
    features: [
      "基础慢食底盆 × 1",
      "食品级材质",
      "易清洗设计",
      "防撒粮结构",
      "7天无理由退货",
    ],
    levels: "Level 1",
    highlighted: false,
  },
  {
    id: "standard",
    name: "标准版",
    price: 99,
    features: [
      "基础慢食底盆 × 1",
      "旋转探索层 × 1",
      "食品级材质",
      "可拆卸自由组合",
      "14天无理由退货",
      "赠送《宠物营养指南》电子版",
    ],
    levels: "Level 1 + Level 2",
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro版",
    price: 149,
    originalPrice: 199,
    features: [
      "基础慢食底盆 × 1",
      "旋转探索层 × 1",
      "推拉解谜顶盖 × 1",
      "三层完整训练系统",
      "折叠提手 + 收纳仓",
      "防尘盖板",
      "30天无理由退货",
      "赠送《宠物营养指南》实体书",
      "终身饮食规划咨询服务",
    ],
    levels: "完整三层系统",
    highlighted: true,
    badge: "Best Choice",
  },
];

// ========================
// 默认宠物档案（表单初始值）
// ========================
export const defaultPetProfile = {
  type: "dog" as const,
  age: 2,
  weight: 6.2,
  neutered: true,
  activityLevel: "medium" as const,
  healthGoal: "daily_health" as const,
};
