import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { prisma } from "@/lib/db";
import { chunkText } from "@/lib/rag";
import { embed } from "@/lib/embeddings";

// Reads every .md file in docs/training/, chunks + embeds it, and stores it.
export async function POST() {
  try {
    const dir = path.join(process.cwd(), "docs", "training");
    if (!fs.existsSync(dir)) {
      return NextResponse.json({ error: "docs/training not found" }, { status: 404 });
    }

    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
    let addedChunks = 0;

    for (const file of files) {
      const content = fs.readFileSync(path.join(dir, file), "utf-8");
      const chunks = chunkText(content);
      if (!chunks.length) continue;

      const embeddings = await embed(chunks);

      // Delete previous version of this document, then insert fresh.
      await prisma.document.deleteMany({ where: { title: file } });
      const doc = await prisma.document.create({ data: { title: file, source: file } });

      for (let i = 0; i < chunks.length; i++) {
        const vectorStr = `[${embeddings[i].join(",")}]`;
        await prisma.$executeRaw`
          INSERT INTO "Chunk" ("documentId", "content", "chunkIndex", "embedding")
          VALUES (${doc.id}, ${chunks[i]}, ${i}, ${vectorStr}::vector)
        `;
        addedChunks++;
      }
    }

    return NextResponse.json({ ingestedFiles: files.length, addedChunks });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
