import type { SiteConfig } from "@/types/config";
import { fontConfig } from "./fontConfig";

// 定义站点语言
// 语言代码，例如：'zh_CN', 'zh_TW', 'en', 'ja', 'ru'。
const SITE_LANG = "zh_CN";

export const siteConfig: SiteConfig = {
	// 站点标题
	title: "Dumpling 博客",

	// 站点副标题
	subtitle: "记录生活，分享技术",

	// 站点 URL（部署时请修改为你的域名）
	site_url: "https://example.com",

	// 站点描述
	description:
		"一款清新美观的 Astro 静态博客主题模板。内置丰富的功能组件，支持高度自定义，是分享技术、记录生活的理想平台。",

	// 站点关键词
	keywords: [
		"博客",
		"Astro",
		"Dumpling",
		"主题模板",
		"个人博客",
	],

	// 主题色
	themeColor: {
		// 主题色的默认色相，范围从 0 到 360。例如：红色：0，青色：200，蓝绿色：250，粉色：345
		// hue = 230 对应偏紫的蓝色调
		hue: 230,
		// 是否对访问者隐藏主题色选择器
		fixed: false,
		// 默认模式："light" 亮色，"dark" 暗色，"system" 跟随系统
		defaultMode: "system",
	},

	// 页面整体宽度（单位：rem）
	// 数值越大可以让页面内容区域更宽
	pageWidth: 100,

	// 网站Card样式配置
	card: {
		// 是否开启卡片边框和阴影，开启后让网站更有立体感
		border: true,
	},

	// Favicon 配置
	favicon: [
		{
			src: "https://re.tsh520.cn/zl/tx.webp",
		},
	],

	// 导航栏配置
	navbar: {
		// 导航栏Logo
		// 支持四种类型：
		// 1. Astro图标库: { type: "icon", value: "material-symbols:home-pin-outline" }
		// 2. 本地图片（public目录，不优化）: { type: "image", value: "/assets/images/logo.webp", alt: "Logo" }
		// 3. 本地图片（src目录，自动优化但会增加构建时间，推荐）: { type: "image", value: "assets/images/logo.webp", alt: "Logo" }
		// 4. 网络图片: { type: "url", value: "https://example.com/logo.png", alt: "Logo" }
		logo: {
			type: "icon",
			value: "material-symbols:home-pin-outline",
			alt: "Home",
		},
		// 导航栏标题
		title: "Dumpling",
		// 悬停时显示的互动颜文字
		hoverTitle: "w(ﾟДﾟ)w 不要走！再看看嘛！",
		// 全宽导航栏，导航栏是否占满屏幕宽度，true：占满，false：不占满
		widthFull: false,
		// 导航栏图标和标题是否跟随主题色
		followTheme: false,
	},

	// 站点开始日期（格式: "YYYY-MM-DD"），用于统计运行天数，留空则使用构建日期
	siteStartDate: "",

	// 站点时区（IANA 时区字符串），用于格式化bangumi、rss里的构建日期时间等等..
	// 示例："Asia/Shanghai", "UTC", 如果为空，则按照构建服务器的时区进行时区转换
	timezone: "Asia/Shanghai",

	// 提醒框（Admonitions）配置，修改后需要重启开发服务器才能生效
	// 主题：'github' | 'obsidian' | 'vitepress'，每个主题风���和语法不同，可根据喜好选择
	rehypeCallouts: {
		theme: "github",
	},

	// 文章页底部的"上次编辑时间"卡片开关
	showLastModified: true,

	// 文章过期阈值（天数），超过此天数才显示"上次编辑"卡片
	outdatedThreshold: 30,

	// 是否开启分享海报生成功能
	sharePoster: true,

	// OpenGraph图片功能,注意开启后要渲染很长时间，不建议本地调试的时候开启
	generateOgImages: false,

	// bangumi配置
	bangumi: {
		// Bangumi用户ID（留空使用本地数据）
		userId: "",
	},

	// 豆瓣配置
	douban: {
		// 豆瓣用户ID，用于影视与游戏页面的跳转
		userId: "",
	},

	// 页面开关配置 - 控制特定页面的访问权限，设为false会返回404
	pages: {
		sponsor: false,
		guestbook: true,
		bangumi: false,
		books: true,
		moviesGames: true,
		musicPage: true,
		changelog: true,
	},

	// 分类导航栏开关，在首页和归档页顶部显示分类快捷导航
	categoryBar: true,

	// 文章列表布局配置
	postListLayout: {
		// 默认布局模式："list" 列表模式（单列布局），"grid" 网格模式（多列布局）
		defaultMode: "grid",
		// 是否允许用户切换布局
		allowSwitch: true,
		// 网格布局配置，仅在 defaultMode 为 "grid" 或允许切换布局时生效
		grid: {
			// 是否开启瀑布流布局，同时有封面图和无封面图的混合文章推荐开启
			masonry: false,
			// 网格模式列数：2 或 3
			// 2列是默认模式，在任何侧边栏配置下均可生效
			// 3列模式仅在单侧边栏（或无侧边栏）时生效，
			columns: 3,
		},
	},

	// 分页配置
	pagination: {
		// 每页显示的文章数量
		postsPerPage: 10,
	},

	// 统计分析
	analytics: {
		// Google Analytics ID (留空不启用)
		googleAnalyticsId: "",
		// Microsoft Clarity ID (留空不启用)
		microsoftClarityId: "",
	},

	// 图像优化及响应式配置
	imageOptimization: {
		// 输出图片格式: "avif" | "webp" | "both"
		formats: "webp",
		// 图片压缩质量 (1-100)
		quality: 85,
	},

	// 地图配置
	mapConfig: {
		// 高德地图 Web端 JS API Key（留空则使用免费 Leaflet + OpenStreetMap）
		// 申请地址: https://console.amap.com/dev/key/app
		amapKey: "",
		// 地图初始中心点 [经度, 纬度]
		center: [104.195, 35.861],
		// 初始缩放级别
		zoom: 4,
		// 是否显示地图标记点
		showMarkers: true,
	},

	// 字体配置
	// 在src/config/fontConfig.ts中配置具体字体
	font: fontConfig,

	// 站点语言，在本配置文件顶部SITE_LANG定义
	lang: SITE_LANG,
};
