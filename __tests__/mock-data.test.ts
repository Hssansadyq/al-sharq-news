import { describe, it, expect } from "vitest";
import { newsArticles, galleryImages, socialLinks, aboutInfo } from "../lib/mock-data";

describe("Mock Data", () => {
  it("should have news articles", () => {
    expect(newsArticles).toBeDefined();
    expect(Array.isArray(newsArticles)).toBe(true);
    expect(newsArticles.length).toBeGreaterThan(0);
  });

  it("should have valid news article structure with new fields", () => {
    newsArticles.forEach((article) => {
      expect(article).toHaveProperty("id");
      expect(article).toHaveProperty("title");
      expect(article).toHaveProperty("category");
      expect(article).toHaveProperty("date");
      expect(article).toHaveProperty("image");
      expect(article).toHaveProperty("rating");
      expect(article).toHaveProperty("comments");
      expect(article).toHaveProperty("isUrgent");
    });
  });

  it("should have comments with proper structure", () => {
    const articlesWithComments = newsArticles.filter((a) => a.comments.length > 0);
    articlesWithComments.forEach((article) => {
      article.comments.forEach((comment) => {
        expect(comment).toHaveProperty("id");
        expect(comment).toHaveProperty("author");
        expect(comment).toHaveProperty("text");
        expect(comment).toHaveProperty("date");
        expect(comment).toHaveProperty("likes");
      });
    });
  });

  it("should have urgent articles marked correctly", () => {
    const urgentArticles = newsArticles.filter((a) => a.isUrgent);
    expect(urgentArticles.length).toBeGreaterThan(0);
    urgentArticles.forEach((article) => {
      expect(article.isUrgent).toBe(true);
    });
  });

  it("should have ratings for all articles", () => {
    newsArticles.forEach((article) => {
      expect(article.rating).toBeGreaterThanOrEqual(0);
      expect(article.rating).toBeLessThanOrEqual(5);
    });
  });

  it("should have gallery images", () => {
    expect(galleryImages).toBeDefined();
    expect(Array.isArray(galleryImages)).toBe(true);
    expect(galleryImages.length).toBeGreaterThan(0);
  });

  it("should have social links", () => {
    expect(socialLinks).toBeDefined();
    expect(Array.isArray(socialLinks)).toBe(true);
    expect(socialLinks.length).toBeGreaterThan(0);
  });

  it("should have about info", () => {
    expect(aboutInfo).toBeDefined();
    expect(aboutInfo).toHaveProperty("name");
    expect(aboutInfo).toHaveProperty("email");
    expect(aboutInfo).toHaveProperty("phone");
  });
});
