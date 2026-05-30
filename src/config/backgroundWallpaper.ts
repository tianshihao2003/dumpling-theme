import type { BackgroundWallpaperConfig } from "@/types/config";

export const backgroundWallpaper: BackgroundWallpaperConfig = {
	// 壁纸模式："banner" 横幅壁纸，"overlay" 全屏透明，"none" 纯色背景无壁纸
	mode: "banner",
	// 是否允许用户通过导航栏切换壁纸模式，设为false可提升性能（只渲染当前模式）
	switchable: true,
	/**
	 * 背景图片配置
	 * 图片路径支持三种格式：
	 * 1. public 目录（以 "/" 开头，不优化）："/assets/images/banner.avif"
	 * 2. src 目录（不以 "/" 开头，自动优化但会增加构建时间）："assets/images/banner.avif"
	 * 3. 远程 URL："https://example.com/banner.jpg"
	 *
	 * 支持配置多张图片（数组），每次刷新页面随机显示一张。
	 * 推荐使用 Unsplash 免费图源或自己的图床作为默认背景。
	 */
	src: {
		desktop: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
		mobile: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1080&q=80",
	},
	// Banner模式特有配置
	banner: {
		// 图片位置，支持所有 CSS object-position 值
		position: "center",

		// 主页横幅文字
		homeText: {
			// 是否启用主页横幅文字
			enable: true,
			// 是否允许用户通过控制面板切换横幅标题显示
			switchable: true,
			// 主页横幅主标题
			title: "你好，世界！",
			// 主页横幅主标题字体大小
			titleSize: "3.8rem",
			// 主页横幅副标题（支持数组，打字机模式循环显示，或随机显示一条）
			subtitle: [
				"欢迎使用 Dumpling 主题，快速搭建你的个人博客。",
				"记录生活、分享技术、连接世界。",
				"每一篇博客，都是一次成长的见证。",
			],
			// 主页横幅副标题字体大小
			subtitleSize: "1.5rem",
			typewriter: {
				// 是否启用打字机效果
				enable: true,
				// 打字速度（毫秒）
				speed: 100,
				// 删除速度（毫秒）
				deleteSpeed: 50,
				// 完全显示后的暂停时间（毫秒）
				pauseTime: 2000,
			},
		},
		// 图片来源
		credit: {
			enable: {
				desktop: true,
				mobile: true,
			},
			text: {
				desktop: "图片来源 Unsplash",
				mobile: "图片来源 Unsplash",
			},
			url: {
				desktop: "https://unsplash.com",
				mobile: "https://unsplash.com",
			},
		},
		// 横幅导航栏配置
		navbar: {
			// 横幅导航栏透明模式："semi" 半透明，"full" 完全透明，"semifull" 动态透明
			transparentMode: "semifull",
			// 是否开启毛玻璃模糊效果
			enableBlur: true,
			// 毛玻璃模糊度
			blur: 3,
		},
		// 水波纹动画效果配置
		waves: {
			enable: {
				desktop: true,
				mobile: true,
			},
			// 是否允许用户通过控制面板切换水波纹动画
			switchable: true,
		},
	},
	// 全屏透明覆盖模式特有配置
	overlay: {
		// 层级，确保壁纸在背景层
		zIndex: -1,
		// 壁纸透明度
		opacity: 0.8,
		// 背景模糊程度
		blur: 1,
	},
};
