-- AlterTable
ALTER TABLE "public"."Account" ALTER COLUMN "type" DROP NOT NULL,
ALTER COLUMN "type" SET DEFAULT 'oauth';
