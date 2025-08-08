-- AlterTable
ALTER TABLE "public"."Match" ALTER COLUMN "status" SET DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "isBot" BOOLEAN NOT NULL DEFAULT false;
