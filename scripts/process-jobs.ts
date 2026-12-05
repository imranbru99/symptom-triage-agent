import { loadEnv } from "../src/lib/load-env";

loadEnv();

async function main() {
  const { processPendingJobs } = await import("../src/lib/jobs");
  const { prisma } = await import("../src/lib/prisma");
  const result = await processPendingJobs();
  console.log(JSON.stringify(result));
  await prisma.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
