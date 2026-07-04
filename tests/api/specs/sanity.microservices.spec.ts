import { test, expect } from '@playwright/test';
import { PublicApiCheck } from '../types/public_api.types';

const PUBLIC_APIS: PublicApiCheck[] = [
    {
        name: 'JSONPlaceholder',
        url: 'https://jsonplaceholder.typicode.com/posts/1',
    },
    {
        name: 'PokeAPI',
        url: 'https://pokeapi.co/api/v2/pokemon/1',
    },
    {
        name: 'HTTPBin',
        url: 'https://htpbin.org/get',  // This one fails
    },
    {
        name: 'Cat Fact API',
        url: 'https://catfact.ninja/fact',
    },
];

test.describe('Sanity - Public APIs Online', () => {
    for (const api of PUBLIC_APIS) {
        test(`Should have ${api.name} online`, {
            tag: ['@sanity', '@microservices'],
        }, async ({ request }) => {
            const response = await request.get(api.url);

            expect(response.ok()).toBeTruthy();
        });
    }
});
