// Must be the first import: ES module imports run before any code in this file.
import "dotenv/config";

import { prisma } from "./config/prisma.js";
import app from "./app.js";
import { ensureSections } from "./service/cmsService.js";
import { ensureAcademicDefaults } from "./service/admin/academicService.js";

async function main() {
  try {
    await prisma.$connect();

    // Create any missing church website sections with their default content.
    // Runs on every start (cPanel has no seed step); existing edits are kept.
    try {
      const created = await ensureSections();
      if (created > 0) console.log(`CMS: created ${created} default section(s)`);
    } catch (err) {
      console.error("CMS: could not create default sections:", err);
    }

    try {
      await ensureAcademicDefaults();
    } catch (err) {
      console.error("Academics: could not create defaults:", err);
    }

    const port = Number(process.env.PORT ?? 3000);
    const server = app.listen(port, () => {
      console.log(`Server listening on ${port}`);
    });

    const shutdown = async () => {
      console.log("Shutting down...");
      await prisma.$disconnect();
      server.close(() => process.exit(0));
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (err) {
    console.error("Startup failure:", err);
    process.exit(1);
  }
}

main();