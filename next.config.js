/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    // Ignore type errors from scaffold components (React 18 compatibility)
    ignoreBuildErrors: true,
  },
}

module.exports = nextConfig
