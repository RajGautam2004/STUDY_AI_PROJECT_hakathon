// Lightweight chunking + keyword-overlap retrieval.
// No external vector DB needed — works fully offline for retrieval,
// only the final answer generation calls the AI provider.

export function chunkText(text, chunkSize = 800, overlap = 120) {
  const clean = text.replace(/\s+/g, " ").trim();
  const chunks = [];
  let start = 0;
  let idx = 0;
  while (start < clean.length) {
    const end = Math.min(start + chunkSize, clean.length);
    chunks.push({ id: idx++, text: clean.slice(start, end) });
    start += chunkSize - overlap;
  }
  return chunks;
}

function tokenize(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

// Returns the top N chunks most relevant to the query, scored by word overlap.
export function retrieveRelevantChunks(chunks, query, topN = 4) {
  const qWords = new Set(tokenize(query));
  if (qWords.size === 0) return chunks.slice(0, topN);

  const scored = chunks.map((c) => {
    const cWords = tokenize(c.text);
    let score = 0;
    for (const w of cWords) if (qWords.has(w)) score++;
    return { ...c, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((c) => c.score > 0).slice(0, topN);
  return top.length ? top : chunks.slice(0, topN);
}
