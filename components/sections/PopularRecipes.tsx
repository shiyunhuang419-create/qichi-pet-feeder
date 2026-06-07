"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Flame, ChefHat, Users, Zap, ImageIcon } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { popularRecipes } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const difficultyMap: Record<string, { label: string; color: string }> = {
  easy: { label: "简单", color: "text-green-500 bg-green-50" },
  medium: { label: "中等", color: "text-orange-500 bg-orange-50" },
  hard: { label: "进阶", color: "text-red-500 bg-red-50" },
};

function RecipeImage({ recipe }: { recipe: typeof popularRecipes[0] }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="w-full h-[220px] flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
        <ImageIcon className="w-10 h-10 text-gray-300 mb-2" />
        <span className="text-sm text-gray-400">{recipe.name}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[220px] bg-gray-100">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-[#FF9A3D] border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      <img
        src={recipe.image}
        alt={recipe.name}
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

export default function PopularRecipes() {
  return (
    <SectionWrapper
      id="popular-recipes"
      title="热门健康食谱"
      description="营养师推荐的均衡搭配，让毛孩子吃得健康又美味"
      maxWidth="wide"
      className="bg-white"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {popularRecipes.map((recipe, i) => (
          <motion.div
            key={recipe.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -8 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all group cursor-pointer"
          >
            {/* 图片 */}
            <div className="relative overflow-hidden">
              <RecipeImage recipe={recipe} />
              {/* 难度标签 */}
              <div className="absolute top-4 right-4">
                <span
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-semibold",
                    difficultyMap[recipe.difficulty].color
                  )}
                >
                  {difficultyMap[recipe.difficulty].label}
                </span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-bold text-xl text-[#1A1A1A] mb-3">
                {recipe.name}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">
                {recipe.description}
              </p>

              <div className="flex items-center gap-4 text-xs text-gray-400 mb-5 flex-wrap">
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 rounded-full">
                  <Flame className="w-3.5 h-3.5 text-[#FF9A3D]" />
                  {recipe.calories} kcal
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 rounded-full">
                  <ChefHat className="w-3.5 h-3.5 text-gray-400" />
                  {difficultyMap[recipe.difficulty].label}
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 rounded-full">
                  <Users className="w-3.5 h-3.5 text-gray-400" />
                  {recipe.suitableFor}
                </span>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-sm text-gray-400">慢食等级</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map((lvl) => (
                    <div
                      key={lvl}
                      className={cn(
                        "w-2.5 h-2.5 rounded-full transition-all",
                        lvl <= recipe.slowFeedLevel
                          ? "scale-110"
                          : "bg-gray-200"
                      )}
                      style={
                        lvl <= recipe.slowFeedLevel
                          ? {
                              backgroundColor:
                                lvl === 1
                                  ? "#FFD93D"
                                  : lvl === 2
                                    ? "#68C96B"
                                    : "#7EC8E3",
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
    </SectionWrapper>
  );
}
