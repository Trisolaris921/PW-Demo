import { test, expect } from '@playwright/test';
import { Post } from '../types/post.types';

test.describe('JSONPlaceholder /posts API Tests', () => {
  test('Should return status 200 (OK) and 100 posts', {
    tag: ['@contract'],
  }, async ({ request }) => {
    const response = await request.get('/posts');
    const posts = (await response.json()) as Post[];

    expect(response.ok()).toBeTruthy();
    expect(posts).toHaveLength(100);
  });

  test('Each post should match expected structure', {
    tag: ['@contract', '@data-validation'],
  }, async ({ request }) => {
    const response = await request.get('/posts');
    const posts = (await response.json()) as Post[];

    expect(response.ok()).toBeTruthy();

    for (const post of posts) {
      expect(post).toEqual({
        userId: expect.any(Number),
        id: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String),
      });
    }
  });

  test('Should filter posts by userId query param', {
    tag: ['@contract', '@regression'],
  }, async ({ request }) => {
    const response = await request.get('/posts', {
      params: { userId: 2 },
    });
    const posts = (await response.json()) as Post[];

    expect(response.ok()).toBeTruthy();
    expect(posts.length).toBeGreaterThan(0);

    for (const post of posts) {
      expect(post.userId).toBe(2);
    }
  });

  test('Should create a post with expected response shape', {
    tag: ['@contract', '@regression'],
  }, async ({ request }) => {
    const payload = {
      userId: 11,
      title: 'Nuevo post de prueba',
      body: 'Hola TribuQE!',
    };

    const response = await request.post('/posts', { data: payload });
    const createdPost = (await response.json()) as Post;

    expect(response.status()).toBe(201);
    expect(createdPost).toEqual({
      ...payload,
      id: expect.any(Number),
    });
  });
});
