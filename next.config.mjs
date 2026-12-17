/** @type {import('next').NextConfig} */
const nextConfig = {
  // The chat-app card inlines its client library and brand fonts, read from node_modules at runtime.
  outputFileTracingIncludes: { '/mcp': ['./node_modules/@modelcontextprotocol/ext-apps/dist/src/app-with-deps.js', './node_modules/@fontsource/fredoka/files/fredoka-latin-600-normal.woff2', './node_modules/@fontsource-variable/nunito-sans/files/nunito-sans-latin-wght-normal.woff2'] },
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() { return [{ source: '/court', destination: '/proof-it', permanent: true },{ source: '/recipes/cookies', destination: '/recipes/chocolate-chip-cookies', permanent: true }]; },
  async headers() {
    return [{ source: '/(.*)', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ] }];
  },
};
export default nextConfig;
