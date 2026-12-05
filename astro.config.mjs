import { defineConfig } from 'astro/config';

// 上线前把 site 换成真实域名。
export default defineConfig({
  site: 'https://manyige.com',
  output: 'static',
  trailingSlash: 'never',
});
