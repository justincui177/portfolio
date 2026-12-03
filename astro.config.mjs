import { defineConfig } from 'astro/config';
// GitHub Actions can derive these from the repository's identity.
const repository = process.env.GITHUB_REPOSITORY;
const [owner, repo] = repository?.split('/') ?? ['justincui177', 'portfolio'];
const base = process.env.PUBLIC_BASE || (repo.toLowerCase() === `${owner.toLowerCase()}.github.io` ? '/' : `/${repo}/`);
export default defineConfig({
  site: process.env.PUBLIC_SITE || `https://${owner}.github.io`,
  base, output: 'static', trailingSlash: 'always',
  devToolbar: { enabled: false },
});
