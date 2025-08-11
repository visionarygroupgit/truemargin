/*
  Warnings:

  - A unique constraint covering the columns `[clerkId]` on the table `UserProfile` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `clerkId` to the `UserProfile` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."UserProfile" ADD COLUMN     "clerkId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "UserProfile_clerkId_key" ON "public"."UserProfile"("clerkId");
