-- AlterTable
ALTER TABLE "public"."Answer" ALTER COLUMN "correctAnswer" DROP NOT NULL;

-- AlterTable
ALTER TABLE "public"."Match" ADD COLUMN     "opponentScore" INTEGER,
ADD COLUMN     "playerScore" INTEGER;
