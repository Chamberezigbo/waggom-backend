-- AlterTable
ALTER TABLE `CourseOffering` ADD COLUMN `overview` TEXT NULL;

-- CreateTable
CREATE TABLE `OfferingWeek` (
    `id` VARCHAR(191) NOT NULL,
    `offeringId` VARCHAR(191) NOT NULL,
    `number` INTEGER NOT NULL,
    `topic` VARCHAR(191) NOT NULL,
    `details` TEXT NULL,

    UNIQUE INDEX `OfferingWeek_offeringId_number_key`(`offeringId`, `number`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Material` (
    `id` VARCHAR(191) NOT NULL,
    `offeringId` VARCHAR(191) NOT NULL,
    `weekNumber` INTEGER NULL,
    `title` VARCHAR(191) NOT NULL,
    `url` VARCHAR(1000) NOT NULL,
    `kind` VARCHAR(191) NOT NULL DEFAULT 'link',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `OfferingWeek` ADD CONSTRAINT `OfferingWeek_offeringId_fkey` FOREIGN KEY (`offeringId`) REFERENCES `CourseOffering`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Material` ADD CONSTRAINT `Material_offeringId_fkey` FOREIGN KEY (`offeringId`) REFERENCES `CourseOffering`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
