import type { SponsorConfig } from "../types/config";

export const sponsorConfig: SponsorConfig = {
	title: "赞助",
	description: "如果这个主题对你有帮助，欢迎请我喝杯奶茶~",
	usage: "感谢你的支持，这将鼓励我继续维护和更新这个开源项目。",
	methods: [
		{
			name: "GitHub Sponsors",
			icon: "simple-icons:githubsponsors",
			link: "https://github.com/sponsors",
			description: "通过 GitHub 赞助",
			enabled: true,
		},
	],
	sponsors: [],
	showSponsorsList: true,
	showButtonInPost: false,
};
