"use client";

import { motion } from "framer-motion";
import { Check, ShoppingCart, Zap, Sparkles } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { pricingPlans } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function PurchaseSection() {
  return (
    <SectionWrapper
      id="purchase"
      title="选择适合你的版本"
      description="无论新手还是资深铲屎官，都能找到合适的方案"
      maxWidth="wide"
      className="bg-[#FAFAFA]"
    >
      <div className="grid lg:grid-cols-3 gap-6 items-end max-w-5xl mx-auto">
        {pricingPlans.map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            whileHover={{ y: -10 }}
            className={cn(
              "bg-white rounded-3xl shadow-sm border overflow-hidden transition-all",
              plan.highlighted
                ? "border-[#FF9A3D] shadow-xl shadow-orange-100 scale-[1.03] lg:-mt-4"
                : "border-gray-100 hover:shadow-lg"
            )}
          >
            {/* 高亮标签 */}
            {plan.badge && (
              <div className="bg-gradient-to-r from-[#FF9A3D] to-orange-400 text-white text-center py-2 text-sm font-semibold flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" />
                {plan.badge}
              </div>
            )}

            <div className="p-8">
              {/* 套餐名和等级 */}
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">
                {plan.name}
              </h3>
              <p className="text-sm text-gray-400 mb-6">{plan.levels}</p>

              {/* 价格 */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-sm text-gray-400">¥</span>
                  <span className="text-4xl font-bold text-[#1A1A1A]">
                    {plan.price}
                  </span>
                </div>
                {plan.originalPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    ¥{plan.originalPrice}
                  </span>
                )}
              </div>

              {/* 特性列表 */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm">
                    <Check
                      className={cn(
                        "w-4 h-4 mt-0.5 flex-shrink-0",
                        plan.highlighted ? "text-[#FF9A3D]" : "text-[#68C96B]"
                      )}
                    />
                    <span className="text-gray-600">{feat}</span>
                  </li>
                ))}
              </ul>

              {/* CTA 按钮 */}
              <button
                className={cn(
                  "w-full py-3.5 rounded-2xl font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer",
                  plan.highlighted
                    ? "bg-gradient-to-r from-[#FF9A3D] to-orange-400 text-white hover:shadow-xl hover:shadow-orange-200"
                    : "bg-[#FFF4E6] text-[#FF9A3D] hover:bg-[#FF9A3D] hover:text-white"
                )}
              >
                <ShoppingCart className="w-4 h-4" />
                立即购买
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 底部保障信息 */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-10 space-y-2"
      >
        <p className="text-sm text-gray-400">
          🛡️ 所有产品均支持 7-30天无理由退货 · 全国包邮 · 1年质保
        </p>
        <p className="text-xs text-gray-300">
          如有任何问题，请联系客服：400-888-8888
        </p>
      </motion.div>
    </SectionWrapper>
  );
}
