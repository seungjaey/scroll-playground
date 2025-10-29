const withTM = require('next-transpile-modules')(['@thefarmersfront/async-boundary', '@thefarmersfront/lazy-image']);

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  /* config options here */
  reactStrictMode: true,
};

module.exports = withTM(nextConfig);
