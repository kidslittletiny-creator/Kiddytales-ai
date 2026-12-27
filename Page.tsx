```tsx
"use client";

import { useState } from "react";

type StoryPage = {
  page: number;
  title: string;
  text: string;
  illustrationPrompt: string;
};

export default function Home() {
  const [idea, setIdea] = useState("");
  const [category, setCategory] = useState("Petualangan");
  const [pageCount, setPageCount] = useState("5");
  const [style, setStyle] = useState("3D Cute Cartoon");
  const [pages, setPages] = useState<StoryPage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateStory() {
    if (!idea.trim()) {
      setError("Tulis ide cerita terlebih dahulu, ya!");
      return;
    }

    setLoading(true);
    setError("");
    setPages([]);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea,
          category,
          pageCount: Number(pageCount),
          style,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Cerita gagal dibuat.");
      }

      setPages(data.pages || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <nav className="shell nav">
        <div className="brand">
          <span className="brandIcon">✦</span>
          KiddyTales <b>AI</b>
        </div>
        <div className="navNote">Little stories, big imaginations ✨</div>
      </nav>

      <section className="hero">
        <span className="decor d1">🌈</span>
        <span className="decor d2">⭐</span>
        <span className="decor d3">🧸</span>
        <div className="heroTag">MAGICAL STORYBOOK STUDIO</div>
        <h1>Create Magical Stories,<br /><em>One Page at a Time.</em></h1>
        <p>
          Turn your little ideas into wonderful illustrated stories
          for children. Let imagination bloom!
        </p>
      </section>

      <section className="studio">
        <div className="formHead">
          <div>
            <div className="eyebrow">YOUR CREATIVE SPACE</div>
            <h2>Let's make a story! 📖</h2>
          </div>
          <div className="step"><span>01</span> / CREATE</div>
        </div>

        <label htmlFor="idea">What is your story about?</label>
        <input
          id="idea"
          placeholder="Contoh: Petualangan kelinci kecil mencari bintang..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
        />

        <div className="grid">
          <div>
            <label htmlFor="category">Story category</label>
            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Petualangan</option>
              <option>Persahabatan</option>
              <option>Dongeng</option>
              <option>Edukasi</option>
              <option>Hewan</option>
              <option>Keluarga</option>
            </select>
          </div>
          <div>
            <label htmlFor="pageCount">Number of pages</label>
            <select id="pageCount" value={pageCount} onChange={(e) => setPageCount(e.target.value)}>
              <option value="5">5 pages</option>
              <option value="8">8 pages</option>
              <option value="10">10 pages</option>
              <option value="15">15 pages</option>
              <option value="20">20 pages</option>
            </select>
          </div>
        </div>

        <label htmlFor="style">Illustration style</label>
        <select id="style" value={style} onChange={(e) => setStyle(e.target.value)}>
          <option>3D Cute Cartoon</option>
          <option>Watercolor Storybook</option>
          <option>Soft Pastel Illustration</option>
          <option>Anime Kids</option>
          <option>Clay Animation</option>
        </select>

        <div className="format">
          <b>📐 Portrait 9:16</b>
          <span>Vertical storybook</span>
          <small>Designed for beautiful children's story pages.</small>
        </div>

        <button className="generate" onClick={generateStory} disabled={loading}>
          {loading ? "✨ Creating your story..." : "✨ Generate My Story"}
        </button>

        {error && <p className="error">{error}</p>}
        <p className="privacy">Made with love for little dreamers 💗</p>
      </section>

      {pages.length > 0 && (
        <section className="results">
          <div className="formHead">
            <h2>Your magical story ✨</h2>
            <span className="step">{pages.length} PAGES</span>
          </div>
          <div className="pages">
            {pages.map((page) => (
              <article className="pageCard" key={page.page}>
                <div className="pageVisual">
                  <span>PAGE {page.page}</span>
                  <div>🎨</div>
                  <small>ILLUSTRATION PROMPT READY</small>
                </div>
                <div className="pageCopy">
                  <span>PAGE {page.page}</span>
                  <h3>{page.title}</h3>
                  <p>{page.text}</p>
                  <details>
                    <summary>Illustration prompt</summary>
                    {page.illustrationPrompt}
                  </details>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <footer>© 2026 KiddyTales AI · Create little moments of magic 💕</footer>
    </main>
  );
}
```
