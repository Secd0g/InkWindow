import { getPublishedPosts } from '../lib/posts';

export async function GET() {
  const posts = await getPublishedPosts();
  return new Response(JSON.stringify(posts.map((post) => ({
    id: post.id,
    title: post.data.title,
    description: post.data.description || '',
    body: post.body || '',
    date: post.data.date.toISOString().slice(0, 10),
  }))), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
