import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-e746e37d303f48acb02b0b81815e4b23.r2.dev",
      },
      { protocol: "https", hostname: "**.r2.dev" },
      { protocol: "https", hostname: "chrysolyt.com" },
      { protocol: "https", hostname: "www.chrysolyt.com" },
      { protocol: "https", hostname: "api.chrysolyt.com" },
      { protocol: "https", hostname: "db045f03.chrysolyt.com" },
    ],
  },
}

export default nextConfig
