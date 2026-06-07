"use client";

import { motion } from "framer-motion";
import { ChevronRight, Sparkles, ShoppingBag } from "lucide-react";

export default function HeroBanner() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-16 pb-16 bg-gradient-to-b from-[#FFF4E6] via-white to-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* 左侧文字 */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100 mb-6"
            >
              <Sparkles className="w-4 h-4 text-[#FF9A3D]" />
              <span className="text-sm font-medium text-gray-600">
                AI 驱动 · 科学喂养
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A1A1A] leading-tight mb-4"
            >
              让每一餐
              <br />
              都
              <span className="text-[#FF9A3D]"> 更健康</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl text-gray-500 mb-3"
            >
              宠物慢食盒 × AI饮食规划系统
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-gray-400 mb-8 max-w-md"
            >
              科学喂养 · 健康管理 · 趣味慢食训练
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={() => scrollTo("#pet-form")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FF9A3D] text-white font-semibold rounded-2xl hover:bg-orange-500 transition-all hover:shadow-xl hover:shadow-orange-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                立即生成饮食方案
              </button>
              <button
                onClick={() => scrollTo("#product")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1A1A1A] font-semibold rounded-2xl border border-gray-200 hover:border-[#FF9A3D] hover:text-[#FF9A3D] transition-all cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                了解产品
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* 信任指标 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex gap-8 mt-10 pt-8 border-t border-gray-100"
            >
              {[
                { num: "10,000+", label: "宠物已受益" },
                { num: "4.9", label: "用户评分" },
                { num: "98%", label: "推荐率" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-xl font-bold text-[#1A1A1A]">
                    {stat.num}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* 右侧产品图 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            className="flex justify-center"
          >
            <motion.div
              className="relative"
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <img
                src="/images/首页/未命名.png"
                alt="栖迟宠物慢食盒"
                className="w-[550px] md:w-[600px] h-auto object-contain rounded-3xl"
              />
              {/* 装饰光晕 */}
              <div className="absolute -inset-10 bg-gradient-radial from-[#FF9A3D]/10 to-transparent rounded-full -z-10 blur-3xl" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
