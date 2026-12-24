/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  htmlLimitedBots: /.*/,
  images: {
    // Serve local API images directly in development (Next blocks private IP optimization).
    unoptimized: process.env.NODE_ENV === "development",
    remotePatterns: [
      {
        protocol: new URL(process.env.NEXT_PUBLIC_API_URL).protocol.replace(":", ""),
        hostname: new URL(process.env.NEXT_PUBLIC_API_URL).hostname,
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
    ],
  },
  turbopack: {
    // ffmpeg's optional classWorkerURL branch can't resolve statically; we never pass it
    ignoreIssue: [{ path: "**/node_modules/@ffmpeg/ffmpeg/**", title: /Module not found/ }],
  },
};

export default nextConfig;
