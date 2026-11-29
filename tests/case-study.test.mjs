import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { projects } from "../data/projects.ts";
import { getRenderableCaseStudySections } from "../lib/case-study.ts";

test("keeps documented case-study sections and hides empty ones", () => {
  const study = {
    sections: [
      { id: "overview", kind: "text", body: ["Context"] },
      { id: "features", kind: "features", groups: [] },
      { id: "gallery", kind: "gallery" },
    ],
  };
  const project = { gallery: [{ src: "/shot.webp" }] };

  assert.deepEqual(
    getRenderableCaseStudySections(study, project).map((section) => section.id),
    ["overview", "gallery"],
  );
});

test("every project gallery points to an available screenshot", () => {
  const screenshots = projects.flatMap((project) => project.gallery ?? []);

  assert.ok(screenshots.length > 0);
  for (const screenshot of screenshots) {
    assert.ok(existsSync(resolve("public", `.${screenshot.src}`)), `Missing screenshot: ${screenshot.src}`);
  }
});

test("every unique application screen is captured and registered in its project gallery", () => {
  const slugs = [
    "cgi-agentic-rag",
    "stream-etl",
    "recommandation-system",
    "demand-forecasting-ml",
    "foodnow",
    "fleet-management",
  ];

  for (const slug of slugs) {
    const manifestPath = resolve("public", "projects", "live", slug, "manifest.json");
    assert.ok(existsSync(manifestPath), `Missing screenshot manifest: ${slug}`);

    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    const project = projects.find((entry) => entry.slug === slug);
    assert.ok(project, `Missing portfolio project: ${slug}`);
    assert.equal(manifest.projectSlug, slug);
    assert.ok(manifest.captures.length > 0, `No screens captured: ${slug}`);
    assert.equal(new Set(manifest.captures.map((capture) => capture.src)).size, manifest.captures.length);

    for (const capture of manifest.captures) {
      assert.ok(capture.route && capture.state && capture.role, `Missing screen context: ${capture.file}`);
      assert.ok(capture.alt?.en && capture.alt?.fr, `Missing bilingual alt text: ${capture.file}`);
      assert.ok(capture.width > 0 && capture.height > 0, `Missing dimensions: ${capture.file}`);
      assert.ok(capture.src.startsWith(`/projects/live/${slug}/`), `Capture stored under wrong project: ${capture.src}`);
      assert.ok(existsSync(resolve("public", `.${capture.src}`)), `Missing capture file: ${capture.src}`);
      assert.ok(project.gallery?.some((image) => image.src === capture.src), `Capture not shown in gallery: ${capture.src}`);
    }

    const imageFiles = readdirSync(resolve("public", "projects", "live", slug))
      .filter((file) => /\.(png|jpe?g|webp)$/i.test(file));
    assert.equal(imageFiles.length, manifest.captures.length, `Unlisted capture image: ${slug}`);
  }
});
