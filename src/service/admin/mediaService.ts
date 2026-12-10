import fs from 'node:fs/promises';
import path from 'node:path';
import { prisma } from '../../config/prisma.js';
import { NotFoundError, BadRequestError } from '../../utils/AppError.js';

export async function createMedia(file: Express.Multer.File | undefined, alt?: string) {
  if (!file) throw new BadRequestError('An image file is required (field name "file")');
  return prisma.mediaAsset.create({
    data: {
      url: `/uploads/${file.filename}`,
      filename: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      alt: alt?.trim() || null,
    },
  });
}

export async function listMedia() {
  return prisma.mediaAsset.findMany({ orderBy: { createdAt: 'desc' } });
}

/** Deletes the library entry and its file. Sections still pointing at it will show a broken image. */
export async function deleteMedia(id: string) {
  const media = await prisma.mediaAsset.findUnique({ where: { id } });
  if (!media) throw new NotFoundError('Media not found');
  await prisma.mediaAsset.delete({ where: { id } });

  const file = path.join('uploads', path.basename(media.url));
  await fs.unlink(file).catch(() => undefined);
  return { success: true };
}
