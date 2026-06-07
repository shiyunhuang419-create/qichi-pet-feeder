"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, ArrowRight, Tag, ImageIcon } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { knowledgeArticles } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

function ArticleImage({ article }: { article: typeof knowledgeArticles[0] }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="w-full h-[200px] flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
        <ImageIcon className="w-10 h-10 text-gray-300 mb-2" />
        <span className="text-xs text-gray-400">{article.title}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[200px] bg-gray-100">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-[#FF9A3D] border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      <img
        src={article.image}
        alt={article.title}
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

export default function KnowledgeBase() {
  return (
    <SectionWrapper
      id="knowledge"
      title="宠物饮食知识库"
      description="科学的喂养知识，帮助你成为更懂宠物的主人"
      maxWidth="wide"
      className="bg-[#FAFAFA]"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {knowledgeArticles.map((article, i) => (
          <motion.article
            key={article.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group cursor-pointer"
          >
            {/* 封面图 */}
            <div className="relative overflow-hidden">
              <ArticleImage article={article} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>

            <div className="p-6">
              {/* 标签 */}
              <div className="flex flex-wrap gap-2 mb-3">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-[#FFF4E6] text-[#FF9A3D] text-xs font-medium rounded-full"
                  >
                    <Tag className="w-3 h-3 inline mr-1" />
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="font-bold text-[#1A1A1A] text-lg mb-2 leading-snug group-hover:text-[#FF9A3D] transition-colors">
                {article.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
                {article.summary}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readTime} 分钟阅读
                </span>
                <span className="text-sm font-medium text-[#FF9A3D] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  阅读全文
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
