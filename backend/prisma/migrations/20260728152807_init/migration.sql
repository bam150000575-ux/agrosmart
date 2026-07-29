-- CreateTable
CREATE TABLE `User` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `fullName` VARCHAR(191) NOT NULL,
    `role` VARCHAR(191) NOT NULL DEFAULT 'FARMER',
    `avatarUrl` VARCHAR(191) NULL,
    `location` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `FieldPlot` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `plotName` VARCHAR(191) NOT NULL,
    `locationLat` DOUBLE NULL,
    `locationLng` DOUBLE NULL,
    `soilType` VARCHAR(191) NULL,
    `altitude` DOUBLE NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AnalysisRecord` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `plotId` VARCHAR(191) NULL,
    `targetCrop` VARCHAR(191) NOT NULL,
    `ph` DOUBLE NOT NULL,
    `humidity` DOUBLE NOT NULL,
    `temperature` DOUBLE NOT NULL,
    `waterReq` DOUBLE NULL,
    `suitabilityScore` INTEGER NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `adviceJson` TEXT NOT NULL,
    `npkFormulaJson` TEXT NOT NULL,
    `imageUrl` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `CropGuide` (
    `id` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `cropName` VARCHAR(191) NOT NULL,
    `scientificName` VARCHAR(191) NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `optimalPhMin` DOUBLE NOT NULL,
    `optimalPhMax` DOUBLE NOT NULL,
    `optimalTempMin` DOUBLE NOT NULL,
    `optimalTempMax` DOUBLE NOT NULL,
    `harvestDays` VARCHAR(191) NOT NULL,
    `imageUrl` VARCHAR(191) NOT NULL,
    `plantingStepsJson` TEXT NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `CropGuide_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `IoTSensor` (
    `id` VARCHAR(191) NOT NULL,
    `plotId` VARCHAR(191) NOT NULL,
    `sensorName` VARCHAR(191) NOT NULL,
    `sensorType` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'ONLINE',
    `battery` INTEGER NOT NULL DEFAULT 100,
    `lastReading` VARCHAR(191) NOT NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `FieldPlot` ADD CONSTRAINT `FieldPlot_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AnalysisRecord` ADD CONSTRAINT `AnalysisRecord_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AnalysisRecord` ADD CONSTRAINT `AnalysisRecord_plotId_fkey` FOREIGN KEY (`plotId`) REFERENCES `FieldPlot`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `IoTSensor` ADD CONSTRAINT `IoTSensor_plotId_fkey` FOREIGN KEY (`plotId`) REFERENCES `FieldPlot`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
