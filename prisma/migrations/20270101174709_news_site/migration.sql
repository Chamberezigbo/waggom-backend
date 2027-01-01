-- AlterTable
ALTER TABLE `News` ADD COLUMN `site` VARCHAR(191) NOT NULL DEFAULT 'both';

-- CreateIndex
CREATE INDEX `News_site_published_idx` ON `News`(`site`, `published`);
