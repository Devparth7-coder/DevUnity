/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@devunity/ui", "@devunity/types"],
  experimental: {
    optimizePackageImports: ["lucide-react"]
  }
};

export default nextConfig;
