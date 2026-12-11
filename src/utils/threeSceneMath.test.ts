import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { AI_PROJECT_IMAGES, getPlateSvgDataUri } from './visualPlates';
import {
  THREE_VIEW_MODES,
  computePacketProgress,
  computeWorkstationOffsets,
} from './threeSceneMath';
import {
  computeParallaxOffset,
  computeScrollProgress,
  computeSectionScrollRatio,
  computeStaggerDelayMs,
} from './scrollMotionMath';
import {
  SITE_PAGES,
  getAdjacentPages,
  resolveCurrentPageIndex,
} from './sitePages';

test('all 4 AI-generated project image assets exist on disk and resolve cleanly', () => {
  const expectedIds = [
    'proj-hrms-hero',
    'proj-cake-hero',
    'proj-class-hero',
    'proj-beauty-hero',
  ];

  for (const id of expectedIds) {
    const relPath = AI_PROJECT_IMAGES[id];
    assert.ok(relPath, `AI image path missing for ${id}`);
    assert.equal(getPlateSvgDataUri(id), relPath);
    const absPath = resolve(process.cwd(), relPath.replace(/^\.\//, ''));
    assert.equal(existsSync(absPath), true, `Missing generated image file: ${absPath}`);
  }
});

test('3D full-stack workstation offsets separate code, website, server, and database layers cleanly', () => {
  const studio = computeWorkstationOffsets(0);
  const exploded = computeWorkstationOffsets(1);
  const clampedHigh = computeWorkstationOffsets(4);
  const clampedLow = computeWorkstationOffsets(-2);

  assert.ok(exploded.codeX < studio.codeX);
  assert.ok(exploded.websiteX > studio.websiteX);
  assert.ok(exploded.serverY > studio.serverY);
  assert.ok(exploded.dbY > studio.dbY);
  assert.deepEqual(clampedHigh, exploded);
  assert.deepEqual(clampedLow, studio);
});

test('3D data packets advance continuously across all 3 Full Stack Development view modes', () => {
  for (const mode of Object.keys(THREE_VIEW_MODES) as Array<keyof typeof THREE_VIEW_MODES>) {
    const cfg = THREE_VIEW_MODES[mode];
    assert.ok(cfg.caption.length > 10);
    assert.ok(!/kinetic/i.test(cfg.label));
    assert.ok(!/kinetic/i.test(cfg.caption));

    const p0 = computePacketProgress(2, 14, 0, cfg.packetSpeed);
    const p1 = computePacketProgress(2, 14, 0.75, cfg.packetSpeed);
    assert.ok(p0 >= 0 && p0 < 1);
    assert.ok(p1 >= 0 && p1 < 1);
    assert.notEqual(p0, p1);
  }
});

test('scroll progress, parallax offsets, and reveal stagger delays compute accurately', () => {
  assert.equal(computeScrollProgress(0, 4000, 900), 0);
  assert.equal(computeScrollProgress(1550, 4000, 900), 0.5);
  assert.equal(computeScrollProgress(4000, 4000, 900), 1);
  assert.equal(computeScrollProgress(100, 800, 900), 0);

  const ratioMid = computeSectionScrollRatio(200, 500, 900);
  assert.ok(ratioMid >= -1 && ratioMid <= 1);

  assert.equal(computeParallaxOffset(0.5, 24), 12);
  assert.equal(computeParallaxOffset(-2, 24), -24);

  assert.equal(computeStaggerDelayMs(0), 0);
  assert.equal(computeStaggerDelayMs(2, 60, 300), 120);
  assert.equal(computeStaggerDelayMs(10, 60, 300), 300);
});

test('all 6 website pages exist on disk and resolve sequentially', () => {
  assert.equal(SITE_PAGES.length, 6);
  for (const [idx, page] of SITE_PAGES.entries()) {
    const absPath = resolve(process.cwd(), page.file);
    assert.equal(existsSync(absPath), true, `Missing page HTML: ${absPath}`);
    assert.equal(resolveCurrentPageIndex(`/${page.file}`), idx);
  }
  assert.equal(resolveCurrentPageIndex('/'), 0);

  const fromFirst = getAdjacentPages(0);
  assert.equal(fromFirst.prev?.file, 'inquiries.html');
  assert.equal(fromFirst.next?.file, 'work.html');

  const fromLast = getAdjacentPages(5);
  assert.equal(fromLast.prev?.file, 'about.html');
  assert.equal(fromLast.next?.file, 'index.html');
});
