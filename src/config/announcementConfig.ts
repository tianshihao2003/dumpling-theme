import type { AnnouncementConfig } from "../types/config";

export const announcementConfig: AnnouncementConfig = {
	title: "欢迎！🎉",
	content: "欢迎来到我的博客！这是一个基于 Dumpling 主题搭建的个人站点，尽情探索吧~",
	icon: "material-symbols:campaign-outline",
	type: "info",
	closable: true,
	link: {
		enable: true,
		text: "了解更多",
		url: "/about/",
		external: false,
	},
};
