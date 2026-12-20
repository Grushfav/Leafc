import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  markGalleryFeatured,
  orderGallerySlides,
} from "./gallery-order.ts";

describe("orderGallerySlides", () => {
  it("keeps the original order when no card is featured", () => {
    const slides = [{ id: "a" }, { id: "b" }, { id: "c" }];
    assert.deepEqual(
      orderGallerySlides(slides).map((slide) => slide.id),
      ["a", "b", "c"],
    );
  });

  it("starts with the featured card and keeps the rest in order", () => {
    const slides = [
      { id: "a" },
      { id: "b", featured: true },
      { id: "c" },
      { id: "d" },
    ];
    assert.deepEqual(
      orderGallerySlides(slides).map((slide) => slide.id),
      ["b", "c", "d", "a"],
    );
  });

  it("uses the first featured card when more than one is marked", () => {
    const slides = [
      { id: "a", featured: true },
      { id: "b", featured: true },
      { id: "c" },
    ];
    assert.deepEqual(
      orderGallerySlides(slides).map((slide) => slide.id),
      ["a", "b", "c"],
    );
  });
});

describe("markGalleryFeatured", () => {
  it("marks only the chosen card as featured", () => {
    const cards = [
      { id: "a", featured: true },
      { id: "b" },
      { id: "c" },
    ];
    assert.deepEqual(markGalleryFeatured(cards, "c"), [
      { id: "a" },
      { id: "b" },
      { id: "c", featured: true },
    ]);
  });
});
