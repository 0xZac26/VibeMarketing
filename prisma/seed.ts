/**
 * Prisma seed script — creates demo data for local development.
 *
 * Run with: npm run db:seed
 *
 * Creates:
 *   - A demo anonymous user
 *   - Syncs questions from the question bank
 */

import { PrismaClient } from "@prisma/client";
import { loadQuestionBank } from "../src/lib/questionBank/loader";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create a demo user
  const demoUser = await prisma.user.upsert({
    where: { sessionId: "demo_session_001" },
    update: {},
    create: {
      sessionId: "demo_session_001",
      name: "Demo User",
    },
  });
  console.log(`✅ Demo user: ${demoUser.id}`);

  // Load and sync question bank
  console.log("📂 Loading question bank...");
  const { questions, errors, totalScanned, validCount } = await loadQuestionBank();

  if (errors.length > 0) {
    console.warn(`⚠️  ${errors.length} question(s) had errors:`);
    for (const err of errors) {
      console.warn(`   ${err.path}: ${err.error}`);
    }
  }

  console.log(`   Scanned: ${totalScanned} | Valid: ${validCount}`);

  for (const q of questions) {
    await prisma.quizQuestion.upsert({
      where: { questionId: q.metadata.id },
      update: {
        metadata: JSON.stringify(q.metadata),
        dimension: q.metadata.dimension,
        sourcePath: q.relativePath,
      },
      create: {
        questionId: q.metadata.id,
        sourcePath: q.relativePath,
        metadata: JSON.stringify(q.metadata),
        dimension: q.metadata.dimension,
      },
    });
  }

  console.log(`✅ Synced ${validCount} question(s) to database`);
  console.log("🎉 Seed complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
