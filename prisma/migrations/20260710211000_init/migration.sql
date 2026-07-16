CREATE TABLE `Enquiry` (
  `id` VARCHAR(191) NOT NULL,
  `reference` VARCHAR(40) NOT NULL,
  `fullName` VARCHAR(160) NOT NULL,
  `company` VARCHAR(160) NULL,
  `email` VARCHAR(320) NOT NULL,
  `phone` VARCHAR(80) NOT NULL,
  `vesselOrImo` VARCHAR(160) NOT NULL,
  `portLocation` VARCHAR(160) NOT NULL,
  `surveyDate` DATE NOT NULL,
  `surveyType` VARCHAR(80) NOT NULL,
  `projectDetails` TEXT NULL,
  `message` TEXT NULL,
  `sourcePath` VARCHAR(200) NOT NULL,
  `consentAccepted` BOOLEAN NOT NULL DEFAULT false,
  `consentAt` DATETIME(3) NOT NULL,
  `status` ENUM('NEW', 'IN_REVIEW', 'CLOSED') NOT NULL DEFAULT 'NEW',
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` DATETIME(3) NOT NULL,
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `NotificationAttempt` (
  `id` VARCHAR(191) NOT NULL,
  `enquiryId` VARCHAR(191) NOT NULL,
  `channel` ENUM('EMAIL', 'WHATSAPP') NOT NULL,
  `provider` ENUM('SMTP', 'META_WHATSAPP_CLOUD', 'DISABLED') NOT NULL,
  `status` ENUM('SUCCESS', 'FAILED', 'SKIPPED') NOT NULL,
  `externalId` VARCHAR(160) NULL,
  `errorCode` VARCHAR(120) NULL,
  `errorMessage` VARCHAR(500) NULL,
  `attemptedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE UNIQUE INDEX `Enquiry_reference_key` ON `Enquiry`(`reference`);
CREATE INDEX `Enquiry_createdAt_idx` ON `Enquiry`(`createdAt`);
CREATE INDEX `Enquiry_status_idx` ON `Enquiry`(`status`);
CREATE INDEX `Enquiry_email_idx` ON `Enquiry`(`email`);
CREATE INDEX `Enquiry_vesselOrImo_idx` ON `Enquiry`(`vesselOrImo`);
CREATE INDEX `NotificationAttempt_enquiryId_idx` ON `NotificationAttempt`(`enquiryId`);
CREATE INDEX `NotificationAttempt_channel_idx` ON `NotificationAttempt`(`channel`);
CREATE INDEX `NotificationAttempt_status_idx` ON `NotificationAttempt`(`status`);
CREATE INDEX `NotificationAttempt_attemptedAt_idx` ON `NotificationAttempt`(`attemptedAt`);

ALTER TABLE `NotificationAttempt`
  ADD CONSTRAINT `NotificationAttempt_enquiryId_fkey`
  FOREIGN KEY (`enquiryId`) REFERENCES `Enquiry`(`id`)
  ON DELETE CASCADE ON UPDATE CASCADE;
