"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, ImageIcon } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { communityPosts } from "@/lib/mock-data";
import type { CommunityPost } from "@/lib/types";
import { cn } from "@/lib/utils";

function CommunityCard({
  post,
  index,
}: {
  post: CommunityPost;
  index: number;
}) {
  const [liked, setLiked] = useState(post.liked);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const toggleLike = () => {
    if (liked) {
      setLikeCount((c) => c - 1);
    } else {
      setLikeCount((c) => c + 1);
    }
    setLiked(!liked);
  };

  const isTall = index % 3 === 0;
  const hasImage = !!post.petPhoto;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all break-inside-avoid mb-5"
    >
      {/* 图片区 */}
      <div className={cn("relative bg-gray-100", isTall ? "h-56" : "h-40")}>
        {hasImage && !imgError ? (
          <>
            {!imgLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-[#FF9A3D] border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            <img
              src={post.petPhoto}
              alt={post.petName}
              className={cn(
                "w-full h-full object-cover transition-opacity duration-300",
                imgLoaded ? "opacity-100" : "opacity-0"
              )}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
            />
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <ImageIcon className="w-10 h-10 text-gray-300 mb-1" />
            <span className="text-xs text-gray-400">暂无照片</span>
          </div>
        )}
      </div>

      {/* 内容 */}
      <div className="p-4">
        {/* 用户信息 */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-[#FFF4E6] rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-[#FF9A3D]">
              {post.petName[0]}
            </span>
          </div>
          <div>
            <div className="text-sm font-semibold text-[#1A1A1A]">
              {post.petName}
            </div>
            <div className="text-xs text-gray-400">{post.petBreed}</div>
          </div>
        </div>

        {/* 菜单标签 */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {post.menu.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 bg-[#FFF4E6] text-[#FF9A3D] text-xs rounded-full font-medium"
            >
              {item}
            </span>
          ))}
        </div>

        {/* 互动按钮 */}
        <div className="flex items-center gap-4 pt-3 border-t border-gray-50">
          <button
            onClick={toggleLike}
            className="flex items-center gap-1.5 text-sm cursor-pointer transition-colors"
          >
            <Heart
              className={cn(
                "w-4 h-4 transition-colors",
                liked
                  ? "text-red-400 fill-red-400"
                  : "text-gray-400 hover:text-red-400"
              )}
            />
            <span className={cn("text-xs", liked ? "text-red-400" : "text-gray-500")}>
              {likeCount}
            </span>
          </button>
          <button className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#7EC8E3] transition-colors cursor-pointer">
            <MessageCircle className="w-4 h-4" />
            <span className="text-xs text-gray-500">{post.comments}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function RecipeCommunity() {
  return (
    <SectionWrapper
      id="community"
      title="今日开饭啦 🐾"
      description="看看其他毛孩子的今日菜单，分享你的喂养日常"
      maxWidth="wide"
      className="bg-[#FAFAFA]"
    >
      {/* CSS Columns 瀑布流 */}
      <div
        className="columns-2 md:columns-3 lg:columns-4 gap-5"
        style={{ columnFill: "balance" }}
      >
        {communityPosts.map((post, i) => (
          <CommunityCard key={post.id} post={post} index={i} />
        ))}
      </div>

      {/* 底部按钮 */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-10"
      >
        <button className="px-8 py-3 bg-white text-[#FF9A3D] font-medium rounded-full border-2 border-[#FF9A3D] hover:bg-[#FF9A3D] hover:text-white transition-all cursor-pointer">
          查看更多分享
        </button>
      </motion.div>
    </SectionWrapper>
  );
}
