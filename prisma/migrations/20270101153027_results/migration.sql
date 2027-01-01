-- CreateTable
CREATE TABLE `Result` (
    `id` VARCHAR(191) NOT NULL,
    `registrationId` VARCHAR(191) NOT NULL,
    `scores` JSON NOT NULL,
    `total` DOUBLE NULL,
    `grade` VARCHAR(191) NULL,
    `points` DOUBLE NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'draft',
    `note` TEXT NULL,
    `submittedAt` DATETIME(3) NULL,
    `approvedAt` DATETIME(3) NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Result_registrationId_key`(`registrationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Result` ADD CONSTRAINT `Result_registrationId_fkey` FOREIGN KEY (`registrationId`) REFERENCES `CourseRegistration`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
