import { glob } from 'astro/loaders'
import { defineCollection, z } from 'astro:content'

const metadataDefinition = () =>
  z
    .object({
      title: z.string().optional(),
      ignoreTitleTemplate: z.boolean().optional(),

      canonical: z.string().url().optional(),

      robots: z
        .object({
          index: z.boolean().optional(),
          follow: z.boolean().optional(),
        })
        .optional(),

      description: z.string().optional(),

      openGraph: z
        .object({
          url: z.string().optional(),
          siteName: z.string().optional(),
          images: z
            .array(
              z.object({
                url: z.string(),
                width: z.number().optional(),
                height: z.number().optional(),
              })
            )
            .optional(),
          locale: z.string().optional(),
          type: z.string().optional(),
        })
        .optional(),

      twitter: z
        .object({
          handle: z.string().optional(),
          site: z.string().optional(),
          cardType: z.string().optional(),
        })
        .optional(),
    })
    .optional()

const postCollection = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/data/post' }),
  schema: z.object({
    publishDate: z.date().optional(),
    updateDate: z.date().optional(),
    draft: z.boolean().optional(),

    title: z.string(),
    excerpt: z.string().optional(),
    image: z.string().optional(),

    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),

    metadata: metadataDefinition(),
  }),
})

const peopleCollection = defineCollection({
  loader: glob({ pattern: ['*.md'], base: 'src/data/people' }),
  schema: z.object({
    title: z.string(),
    branch: z.string().optional(),
  }),
})

const retiredCollection = defineCollection({
  loader: glob({ pattern: ['*.md'], base: 'src/data/retired' }),
  schema: z.object({
    title: z.string(),
    branch: z.string().optional(),
  }),
})

const memorialCollection = defineCollection({
  loader: glob({ pattern: ['*.md'], base: 'src/data/memorial' }),
  schema: z.object({
    title: z.string(),
    branch: z.string().optional(),
  }),
})

const coursesCollection = defineCollection({
  loader: glob({ pattern: ['*.md'], base: 'src/data/courses' }),
  schema: z.object({
    title: z.string(),
    degree: z.string().optional(),
    year: z.number().optional(),
    subtitle: z.string().optional(),
  }),
})

const goodsCollection = defineCollection({
  loader: glob({ pattern: ['*.md'], base: 'src/data/goods' }),
  schema: z.object({
    title: z.string(),
    image: z.string().optional(),
  }),
})

const telegramCollection = defineCollection({
  loader: async () => {
    try {
      const response = await fetch('https://api.topographia.ru/tgapi/json')
      const data = await response.json()

      const messages = data.messages
        .filter((m) => m.message)
        .map((m) => ({
          id: String(m.id),
          date: new Date(m.date * 1000),
          message: m.message,
          ...(m.media?.photo && { photo: `https://api.topographia.ru/tgapi/media/${m.id}/preview` }),
        }))

      return messages
    } catch (error) {
      console.error('An error occurred during fetch:', error)
      return []
    }
  },
  schema: z.object({
    id: z.string(),
    date: z.date(),
    message: z.string(),
    photo: z.string().optional(),
  }),
})

export const collections = {
  post: postCollection,
  people: peopleCollection,
  retired: retiredCollection,
  memorial: memorialCollection,
  courses: coursesCollection,
  goods: goodsCollection,
  telegram: telegramCollection,
}
