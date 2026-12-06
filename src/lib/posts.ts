import { getCollection } from 'astro:content';

export const postsPerPage = 10;
export async function getPublishedPosts() {
  return (await getCollection('posts', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
