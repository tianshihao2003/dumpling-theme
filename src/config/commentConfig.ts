import type { CommentConfig } from "../types/config";

export const commentConfig: CommentConfig = {
	// 评论系统类型：none | twikoo | waline | giscus | disqus | artalk
	// 默认 none，需自行配置评论后端
	type: "none",

	twikoo: {
		envId: "",
		lang: "zh-CN",
		visitorCount: false,
	},

	waline: {
		serverURL: "",
		lang: "zh-CN",
		login: "enable",
		visitorCount: false,
	},

	artalk: {
		server: "",
		locale: "zh-CN",
		visitorCount: false,
	},

	giscus: {
		repo: "",
		repoId: "",
		category: "General",
		categoryId: "",
		mapping: "title",
		strict: "0",
		reactionsEnabled: "1",
		emitMetadata: "1",
		inputPosition: "top",
		lang: "zh-CN",
		loading: "lazy",
	},

	disqus: {
		shortname: "",
	},
};
