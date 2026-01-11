CREATE TABLE `audit_logs` (
	`id` bigint AUTO_INCREMENT NOT NULL,
	`action` varchar(100) NOT NULL,
	`entityType` varchar(100),
	`entityId` int,
	`userId` int,
	`previousValue` json,
	`newValue` json,
	`ipAddress` varchar(45),
	`userAgent` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `audit_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `document_chunks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`documentId` int NOT NULL,
	`chunkIndex` int NOT NULL,
	`content` text NOT NULL,
	`embedding` json,
	`metadata` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `document_chunks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `document_versions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`documentId` int NOT NULL,
	`version` int NOT NULL,
	`content` text,
	`changeDescription` text,
	`changedBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `document_versions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `documents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`externalId` varchar(200),
	`source` enum('drive','gmail','chat','meet','upload','generated') NOT NULL,
	`type` enum('contract','sop','proposal','brief','runbook','transcript','email','other') NOT NULL,
	`title` varchar(500) NOT NULL,
	`content` text,
	`contentHash` varchar(64),
	`mimeType` varchar(100),
	`fileUrl` text,
	`fileKey` varchar(500),
	`fileSize` int,
	`classification` varchar(100),
	`tags` json,
	`metadata` json,
	`ownerId` int,
	`parentId` int,
	`version` int DEFAULT 1,
	`syncStatus` enum('synced','pending','error','conflict') NOT NULL DEFAULT 'pending',
	`lastSyncedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `documents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `domains` (
	`id` int AUTO_INCREMENT NOT NULL,
	`domain` varchar(255) NOT NULL,
	`type` enum('corporate','saas','intelligence','custom') NOT NULL,
	`isActive` boolean DEFAULT true,
	`ssoEnabled` boolean DEFAULT true,
	`brandingConfig` json,
	`features` json,
	`metadata` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `domains_id` PRIMARY KEY(`id`),
	CONSTRAINT `domains_domain_unique` UNIQUE(`domain`)
);
--> statement-breakpoint
CREATE TABLE `email_messages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`externalMessageId` varchar(200),
	`direction` enum('inbound','outbound') NOT NULL,
	`status` enum('draft','queued','sent','delivered','opened','clicked','bounced','failed') NOT NULL DEFAULT 'draft',
	`fromEmail` varchar(320),
	`toEmail` varchar(320),
	`ccEmails` json,
	`subject` varchar(500),
	`bodyHtml` text,
	`bodyText` text,
	`leadId` int,
	`sequenceId` int,
	`sequenceStep` int,
	`classification` varchar(100),
	`priority` enum('low','normal','high','urgent') DEFAULT 'normal',
	`aiDraftResponse` text,
	`humanOverride` boolean DEFAULT false,
	`openCount` int DEFAULT 0,
	`clickCount` int DEFAULT 0,
	`metadata` json,
	`sentAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `email_messages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `email_sequences` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`type` enum('follow_up','onboarding','nurture','reminder','custom') NOT NULL,
	`steps` json,
	`isActive` boolean DEFAULT true,
	`createdBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `email_sequences_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `garage_sale_inquiries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`itemId` int NOT NULL,
	`postingId` int,
	`platform` varchar(100),
	`buyerName` varchar(200),
	`buyerContact` varchar(320),
	`message` text,
	`aiResponse` text,
	`status` enum('new','responded','negotiating','accepted','declined','completed') NOT NULL DEFAULT 'new',
	`respondedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `garage_sale_inquiries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `garage_sale_items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(300) NOT NULL,
	`description` text,
	`aiEnhancedDescription` text,
	`category` varchar(100),
	`condition` enum('new','like_new','good','fair','poor') DEFAULT 'good',
	`price` decimal(10,2),
	`originalPrice` decimal(10,2),
	`currency` varchar(3) DEFAULT 'USD',
	`status` enum('draft','active','pending','sold','archived') NOT NULL DEFAULT 'draft',
	`images` json,
	`aiEditedImages` json,
	`location` varchar(200),
	`shippingAvailable` boolean DEFAULT false,
	`metadata` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `garage_sale_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `invoices` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`leadId` int,
	`invoiceNumber` varchar(50) NOT NULL,
	`status` enum('draft','sent','viewed','paid','overdue','cancelled','refunded') NOT NULL DEFAULT 'draft',
	`subtotal` decimal(12,2) NOT NULL,
	`tax` decimal(10,2) DEFAULT '0',
	`discount` decimal(10,2) DEFAULT '0',
	`total` decimal(12,2) NOT NULL,
	`currency` varchar(3) DEFAULT 'USD',
	`lineItems` json,
	`notes` text,
	`dueDate` timestamp,
	`paidAt` timestamp,
	`sentAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `invoices_id` PRIMARY KEY(`id`),
	CONSTRAINT `invoices_invoiceNumber_unique` UNIQUE(`invoiceNumber`)
);
--> statement-breakpoint
CREATE TABLE `lead_activities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`leadId` int NOT NULL,
	`activityType` enum('call','email','meeting','note','task','status_change') NOT NULL,
	`description` text,
	`outcome` varchar(200),
	`performedBy` int,
	`metadata` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `lead_activities_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`source` varchar(100),
	`status` enum('new','contacted','qualified','proposal','negotiation','won','lost') NOT NULL DEFAULT 'new',
	`firstName` varchar(100),
	`lastName` varchar(100),
	`email` varchar(320),
	`phone` varchar(20),
	`company` varchar(200),
	`title` varchar(100),
	`industry` varchar(100),
	`leadScore` int DEFAULT 0,
	`qualificationNotes` text,
	`assignedTo` int,
	`lastContactedAt` timestamp,
	`nextFollowUpAt` timestamp,
	`metadata` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `leads_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `lenders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`type` enum('bank','credit_union','online','private','sba') NOT NULL,
	`loanTypes` json,
	`minAmount` decimal(12,2),
	`maxAmount` decimal(12,2),
	`minCreditScore` int,
	`minRevenue` decimal(14,2),
	`minBusinessYears` int,
	`aprMin` decimal(5,2),
	`aprMax` decimal(5,2),
	`termMin` int,
	`termMax` int,
	`fundingSpeed` varchar(50),
	`requirements` json,
	`isActive` boolean DEFAULT true,
	`metadata` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `lenders_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `loan_applications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`leadId` int,
	`type` enum('business','personal','mortgage','auto','equipment','sba','line_of_credit') NOT NULL,
	`status` enum('draft','submitted','under_review','approved','denied','funded','withdrawn') NOT NULL DEFAULT 'draft',
	`requestedAmount` decimal(12,2),
	`approvedAmount` decimal(12,2),
	`term` int,
	`termUnit` enum('months','years') DEFAULT 'months',
	`purpose` text,
	`creditScore` int,
	`annualRevenue` decimal(14,2),
	`annualIncome` decimal(12,2),
	`employmentStatus` varchar(50),
	`businessYears` int,
	`qualificationScore` int,
	`qualificationNotes` text,
	`documents` json,
	`metadata` json,
	`submittedAt` timestamp,
	`decidedAt` timestamp,
	`fundedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `loan_applications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `loan_offers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`applicationId` int NOT NULL,
	`lenderId` int NOT NULL,
	`status` enum('pending','offered','accepted','declined','expired') NOT NULL DEFAULT 'pending',
	`offeredAmount` decimal(12,2),
	`apr` decimal(5,2),
	`term` int,
	`monthlyPayment` decimal(10,2),
	`totalCost` decimal(12,2),
	`fees` json,
	`conditions` json,
	`expiresAt` timestamp,
	`offeredAt` timestamp,
	`respondedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `loan_offers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `market_analysis` (
	`id` int AUTO_INCREMENT NOT NULL,
	`region` varchar(200) NOT NULL,
	`regionType` enum('city','county','state','zip','neighborhood') NOT NULL,
	`medianPrice` decimal(12,2),
	`medianRent` decimal(10,2),
	`priceChange30d` decimal(5,2),
	`priceChange90d` decimal(5,2),
	`priceChangeYoY` decimal(5,2),
	`inventoryCount` int,
	`daysOnMarketAvg` int,
	`demandScore` int,
	`supplyScore` int,
	`investmentRating` enum('A','B','C','D','F'),
	`metadata` json,
	`analyzedAt` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `market_analysis_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `marketplace_platforms` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`slug` varchar(100) NOT NULL,
	`baseUrl` text,
	`loginUrl` text,
	`postingConfig` json,
	`crawlerConfig` json,
	`isActive` boolean DEFAULT true,
	`requiresAuth` boolean DEFAULT true,
	`priority` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `marketplace_platforms_id` PRIMARY KEY(`id`),
	CONSTRAINT `marketplace_platforms_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `marketplace_postings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`itemId` int NOT NULL,
	`platform` varchar(100) NOT NULL,
	`externalListingId` varchar(200),
	`listingUrl` text,
	`status` enum('pending','posted','active','expired','removed','sold','error') NOT NULL DEFAULT 'pending',
	`views` int DEFAULT 0,
	`inquiries` int DEFAULT 0,
	`errorMessage` text,
	`postedAt` timestamp,
	`expiresAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `marketplace_postings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `properties` (
	`id` int AUTO_INCREMENT NOT NULL,
	`externalId` varchar(200),
	`source` varchar(100),
	`address` text,
	`city` varchar(100),
	`state` varchar(50),
	`zipCode` varchar(20),
	`country` varchar(50) DEFAULT 'USA',
	`propertyType` enum('single_family','multi_family','condo','townhouse','land','commercial','other'),
	`status` enum('active','pending','sold','off_market','foreclosure','pre_foreclosure','auction') DEFAULT 'active',
	`isDistressed` boolean DEFAULT false,
	`listPrice` decimal(12,2),
	`estimatedValue` decimal(12,2),
	`lastSalePrice` decimal(12,2),
	`lastSaleDate` timestamp,
	`bedrooms` int,
	`bathrooms` decimal(3,1),
	`squareFeet` int,
	`lotSize` decimal(10,2),
	`yearBuilt` int,
	`investmentScore` int,
	`marketTrend` enum('rising','stable','declining'),
	`daysOnMarket` int,
	`pricePerSqFt` decimal(10,2),
	`estimatedRent` decimal(10,2),
	`capRate` decimal(5,2),
	`cashOnCash` decimal(5,2),
	`images` json,
	`features` json,
	`metadata` json,
	`analyzedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `properties_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `property_alerts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(200),
	`criteria` json,
	`isActive` boolean DEFAULT true,
	`lastTriggeredAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `property_alerts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `sync_queue` (
	`id` int AUTO_INCREMENT NOT NULL,
	`documentId` int,
	`operation` enum('create','update','delete','sync') NOT NULL,
	`source` varchar(50) NOT NULL,
	`destination` varchar(50) NOT NULL,
	`status` enum('pending','processing','completed','failed') NOT NULL DEFAULT 'pending',
	`retryCount` int DEFAULT 0,
	`errorMessage` text,
	`payload` json,
	`scheduledAt` timestamp NOT NULL DEFAULT (now()),
	`processedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `sync_queue_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `system_logs` (
	`id` bigint AUTO_INCREMENT NOT NULL,
	`level` enum('debug','info','warn','error','fatal') NOT NULL,
	`service` varchar(100),
	`message` text NOT NULL,
	`context` json,
	`traceId` varchar(64),
	`userId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `system_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `system_status` (
	`id` int AUTO_INCREMENT NOT NULL,
	`service` varchar(100) NOT NULL,
	`component` varchar(100),
	`status` enum('healthy','degraded','down','unknown') NOT NULL DEFAULT 'unknown',
	`statusMessage` text,
	`lastCheckAt` timestamp,
	`responseTimeMs` int,
	`errorCount` int DEFAULT 0,
	`metadata` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `system_status_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `taxonomy_categories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`slug` varchar(200) NOT NULL,
	`description` text,
	`parentId` int,
	`industry` varchar(100),
	`schema` json,
	`retentionDays` int,
	`lifecyclePolicy` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `taxonomy_categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `taxonomy_categories_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `vault_items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`categoryId` int,
	`name` varchar(300) NOT NULL,
	`type` enum('knowledge','credential','template','asset','config') NOT NULL,
	`content` text,
	`encryptedContent` text,
	`tags` json,
	`metadata` json,
	`accessLevel` enum('public','private','restricted') NOT NULL DEFAULT 'private',
	`ownerId` int,
	`expiresAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `vault_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `voice_calls` (
	`id` int AUTO_INCREMENT NOT NULL,
	`externalCallId` varchar(100),
	`direction` enum('inbound','outbound') NOT NULL,
	`status` enum('initiated','ringing','in_progress','completed','failed','no_answer','busy','transferred') NOT NULL DEFAULT 'initiated',
	`fromNumber` varchar(20),
	`toNumber` varchar(20),
	`leadId` int,
	`duration` int,
	`recordingUrl` text,
	`recordingKey` varchar(500),
	`transcription` text,
	`transcriptionStatus` enum('pending','processing','completed','failed') DEFAULT 'pending',
	`sentiment` varchar(50),
	`qualificationScore` int,
	`transferredTo` varchar(100),
	`transferReason` text,
	`aiHandled` boolean DEFAULT true,
	`metadata` json,
	`startedAt` timestamp,
	`endedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `voice_calls_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `voice_scripts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`type` enum('receptionist','cold_call','appointment','follow_up','custom') NOT NULL,
	`script` text NOT NULL,
	`variables` json,
	`isActive` boolean DEFAULT true,
	`createdBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `voice_scripts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `workflow_executions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`workflowId` int NOT NULL,
	`entityType` varchar(50),
	`entityId` int,
	`status` enum('running','completed','failed','paused','escalated') NOT NULL DEFAULT 'running',
	`currentStep` int DEFAULT 0,
	`stepResults` json,
	`startedAt` timestamp NOT NULL DEFAULT (now()),
	`completedAt` timestamp,
	`errorMessage` text,
	CONSTRAINT `workflow_executions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `workflows` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`description` text,
	`type` enum('lead_capture','qualification','outreach','scheduling','delivery','billing','retention') NOT NULL,
	`status` enum('active','paused','draft','archived') NOT NULL DEFAULT 'draft',
	`triggerType` varchar(100),
	`triggerConfig` json,
	`steps` json,
	`escalationRules` json,
	`createdBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `workflows_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','operator','viewer') NOT NULL DEFAULT 'user';--> statement-breakpoint
ALTER TABLE `users` ADD `phone` varchar(20);--> statement-breakpoint
ALTER TABLE `users` ADD `avatar` text;--> statement-breakpoint
ALTER TABLE `users` ADD `controlMode` enum('auto','hybrid','manual') DEFAULT 'auto' NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD `preferences` json;--> statement-breakpoint
ALTER TABLE `audit_logs` ADD CONSTRAINT `audit_logs_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `document_chunks` ADD CONSTRAINT `document_chunks_documentId_documents_id_fk` FOREIGN KEY (`documentId`) REFERENCES `documents`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `document_versions` ADD CONSTRAINT `document_versions_documentId_documents_id_fk` FOREIGN KEY (`documentId`) REFERENCES `documents`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `document_versions` ADD CONSTRAINT `document_versions_changedBy_users_id_fk` FOREIGN KEY (`changedBy`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `documents` ADD CONSTRAINT `documents_ownerId_users_id_fk` FOREIGN KEY (`ownerId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `email_messages` ADD CONSTRAINT `email_messages_leadId_leads_id_fk` FOREIGN KEY (`leadId`) REFERENCES `leads`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `email_sequences` ADD CONSTRAINT `email_sequences_createdBy_users_id_fk` FOREIGN KEY (`createdBy`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `garage_sale_inquiries` ADD CONSTRAINT `garage_sale_inquiries_itemId_garage_sale_items_id_fk` FOREIGN KEY (`itemId`) REFERENCES `garage_sale_items`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `garage_sale_inquiries` ADD CONSTRAINT `garage_sale_inquiries_postingId_marketplace_postings_id_fk` FOREIGN KEY (`postingId`) REFERENCES `marketplace_postings`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `garage_sale_items` ADD CONSTRAINT `garage_sale_items_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `invoices` ADD CONSTRAINT `invoices_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `invoices` ADD CONSTRAINT `invoices_leadId_leads_id_fk` FOREIGN KEY (`leadId`) REFERENCES `leads`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lead_activities` ADD CONSTRAINT `lead_activities_leadId_leads_id_fk` FOREIGN KEY (`leadId`) REFERENCES `leads`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lead_activities` ADD CONSTRAINT `lead_activities_performedBy_users_id_fk` FOREIGN KEY (`performedBy`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `leads` ADD CONSTRAINT `leads_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `leads` ADD CONSTRAINT `leads_assignedTo_users_id_fk` FOREIGN KEY (`assignedTo`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `loan_applications` ADD CONSTRAINT `loan_applications_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `loan_applications` ADD CONSTRAINT `loan_applications_leadId_leads_id_fk` FOREIGN KEY (`leadId`) REFERENCES `leads`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `loan_offers` ADD CONSTRAINT `loan_offers_applicationId_loan_applications_id_fk` FOREIGN KEY (`applicationId`) REFERENCES `loan_applications`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `loan_offers` ADD CONSTRAINT `loan_offers_lenderId_lenders_id_fk` FOREIGN KEY (`lenderId`) REFERENCES `lenders`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `marketplace_postings` ADD CONSTRAINT `marketplace_postings_itemId_garage_sale_items_id_fk` FOREIGN KEY (`itemId`) REFERENCES `garage_sale_items`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `property_alerts` ADD CONSTRAINT `property_alerts_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `sync_queue` ADD CONSTRAINT `sync_queue_documentId_documents_id_fk` FOREIGN KEY (`documentId`) REFERENCES `documents`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `system_logs` ADD CONSTRAINT `system_logs_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `vault_items` ADD CONSTRAINT `vault_items_categoryId_taxonomy_categories_id_fk` FOREIGN KEY (`categoryId`) REFERENCES `taxonomy_categories`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `vault_items` ADD CONSTRAINT `vault_items_ownerId_users_id_fk` FOREIGN KEY (`ownerId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `voice_calls` ADD CONSTRAINT `voice_calls_leadId_leads_id_fk` FOREIGN KEY (`leadId`) REFERENCES `leads`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `voice_scripts` ADD CONSTRAINT `voice_scripts_createdBy_users_id_fk` FOREIGN KEY (`createdBy`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `workflow_executions` ADD CONSTRAINT `workflow_executions_workflowId_workflows_id_fk` FOREIGN KEY (`workflowId`) REFERENCES `workflows`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `workflows` ADD CONSTRAINT `workflows_createdBy_users_id_fk` FOREIGN KEY (`createdBy`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;