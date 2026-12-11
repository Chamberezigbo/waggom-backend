import multer from 'multer';
import { BadRequestError } from './AppError.js';

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    const ext = file.originalname.split('.').pop();
    const unique = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, unique + (ext ? '.' + ext : ''));
  }
});
const upload = multer({ storage });

export default upload;

const IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const IMAGE_EXTS = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif']);
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

/** Admin image uploads (CMS media library, news images): images only, max 5 MB. */
export const imageUpload = multer({
  storage,
  limits: { fileSize: MAX_IMAGE_BYTES, files: 1 },
  fileFilter: (_req, file, cb) => {
    const ext = file.originalname.split('.').pop()?.toLowerCase() ?? '';
    if (IMAGE_TYPES.has(file.mimetype) && IMAGE_EXTS.has(ext)) return cb(null, true);
    cb(new BadRequestError('Only JPG, PNG, WEBP or GIF images are allowed'));
  },
});
