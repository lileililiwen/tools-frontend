/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config, { dev }) => {
    // When in dev mode, instruct webpack's watcher to ignore system folders that can cause
    // EINVAL errors on Windows when the recursive file watcher tries to stat protected paths.
    if (dev) {
      config.watchOptions = {
        ignored: ['**/node_modules/**', '**/@System Volume Information/**'],
      };
    }
    return config;
  },
};

module.exports = nextConfig;
