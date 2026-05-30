import type { ProfileConfig } from "../types/config";

export const profileConfig: ProfileConfig = {
	// 头像
	avatar: "https://re.tsh520.cn/zl/tx.webp",

	// 名字
	name: "团子和蛋糕",

	// 个人签名
	bio: "海棠花未眠，老陈总在我身边",

	// 链接配置
	links: [
		{
			name: "WeChat",
			icon: "simple-icons:wechat",
			url: "https://re.tsh520.cn/zl/vx.webp",
			showName: false,
		},
		{
			name: "QQ",
			icon: "simple-icons:tencentqq",
			url: "https://re.tsh520.cn/zl/qq.webp",
			showName: false,
		},
		{
			name: "GitHub",
			icon: "simple-icons:github",
			url: "https://github.com/tianshihao2003",
			showName: false,
		},
		{
			name: "Email",
			icon: "material-symbols:mail-outline",
			url: "mailto:3109581507@qq.com",
			showName: false,
		},
		{
			name: "Bilibili",
			icon: "simple-icons:bilibili",
			url: "https://space.bilibili.com/1394731616?spm_id_from=333.1007.0.0",
			showName: false,
		},
	],
};
