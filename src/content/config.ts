import { defineCollection, z } from 'astro:content';

const tipsCollection = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		pubDate: z.coerce.date(),
		description: z.string().optional(),
		tags: z.array(z.string()),
	}),
});

export const collections = {
	tips: tipsCollection,
};