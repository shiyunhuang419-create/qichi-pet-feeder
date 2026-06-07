import { Heart } from "lucide-react";

const footerLinks = {
  产品: ["慢食盒介绍", "产品结构", "使用指南", "购买"],
  服务: ["AI饮食规划", "慢食训练系统", "每日菜单", "菜谱社区"],
  知识: ["饮食知识库", "热门食谱", "用户案例", "FAQ"],
  关于: ["品牌故事", "联系我们", "隐私政策", "用户协议"],
};

const socialLinks = [
  { label: "微信公众号", href: "#" },
  { label: "小红书", href: "#" },
  { label: "抖音", href: "#" },
  { label: "微博", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden">
                <img
                  src="/images/导航栏图标/栖迟.png"
                  alt="栖迟"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-bold text-lg">栖迟 宠物慢食盒</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              科学喂养 · 健康管理 · 趣味慢食训练
            </p>
            <div className="flex gap-4 mt-4">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-xs text-gray-500 hover:text-[#FF9A3D] transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm mb-4 text-white">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-400 hover:text-[#FF9A3D] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 栖迟 宠物慢食盒. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> for our furry friends
          </p>
        </div>
      </div>
    </footer>
  );
}
