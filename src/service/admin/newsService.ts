import { prisma } from '../../config/prisma.js';
import type { NewsCreateDto,NewsUpdateDto } from '../../dto/AdminLoginDto.js';
import { NotFoundError } from '../../utils/AppError.js';
import { parseSite } from '../cmsService.js';

/** A site sees its own posts plus the older posts marked for both. */
const visibleTo = (site: unknown) => ({ site: { in: [parseSite(site), 'both'] } });

// Only these fields may be written from a request body.
function pickNewsFields<T extends NewsUpdateDto>(dto: T) {
  const { title, summary, category, body, imageUrl, published } = dto;
  const data: NewsUpdateDto = {};
  if (title !== undefined) data.title = title;
  if (summary !== undefined) data.summary = summary;
  if (category !== undefined) data.category = category;
  if (body !== undefined) data.body = body;
  if (imageUrl !== undefined) data.imageUrl = imageUrl;
  if (published !== undefined) data.published = Boolean(published);
  return data;
}

export async function createNews(dto: NewsCreateDto, site?: unknown) {
  const news = await prisma.news.create({ data: { ...pickNewsFields(dto), title: dto.title, body: dto.body, site: parseSite(site) } });
  return news;
}

export async function getNews(id: string) {
  const news = await prisma.news.findUnique({ where: { id } });
  if (!news) throw new NotFoundError('News not found');
  return news;
}

export async function listNews(site?: unknown) {
  return prisma.news.findMany({ where: visibleTo(site), orderBy: { createdAt: 'desc' } });
}

export async function updateNews(id: string, dto: NewsUpdateDto) {
  const existing = await prisma.news.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError('News not found');
  return prisma.news.update({ where: { id }, data: pickNewsFields(dto) });
}

export async function deleteNews(id: string) {
  const existing = await prisma.news.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError('News not found');
  await prisma.news.delete({ where: { id } });
  return { success: true };
}

// ---------- Public (published news only) ----------

export async function listPublishedNews(category?: string, site?: unknown) {
  return prisma.news.findMany({
    where: { published: true, ...visibleTo(site), ...(category ? { category } : {}) },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getPublishedNews(id: string, site?: unknown) {
  const news = await prisma.news.findFirst({ where: { id, published: true, ...visibleTo(site) } });
  if (!news) throw new NotFoundError('News not found');
  return news;
}
