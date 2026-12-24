import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { coverCropRect, GALLERY_IMAGE_ASPECT } from "./gallery-media.ts";

describe("coverCropRect", () => {
  it("crops the sides of a wider image to 16:9", () => {
    const crop = coverCropRect(1920, 800, GALLERY_IMAGE_ASPECT);
    assert.equal(crop.sy, 0);
    assert.equal(crop.sh, 800);
    assert.ok(Math.abs(crop.sw / crop.sh - GALLERY_IMAGE_ASPECT) < 0.001);
    assert.ok(Math.abs(crop.sx - (1920 - crop.sw) / 2) < 0.001);
  });

  it("crops the top and bottom of a taller image to 16:9", () => {
    const crop = coverCropRect(1200, 1800, GALLERY_IMAGE_ASPECT);
    assert.equal(crop.sx, 0);
    assert.equal(crop.sw, 1200);
    assert.ok(Math.abs(crop.sw / crop.sh - GALLERY_IMAGE_ASPECT) < 0.001);
    assert.ok(Math.abs(crop.sy - (1800 - crop.sh) / 2) < 0.001);
  });

  it("keeps a 16:9 image uncropped", () => {
    const crop = coverCropRect(1600, 900, GALLERY_IMAGE_ASPECT);
    assert.deepEqual(crop, { sx: 0, sy: 0, sw: 1600, sh: 900 });
  });
});
