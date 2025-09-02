/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable experimental features for better performance
  experimental: {
    optimizePackageImports: ["react-icons", "react-bootstrap"],
  },

  // Image optimization configuration
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "job.connectiu.com",
        port: "",
        pathname: "/**",
      },
    ],
  },

  // Webpack configuration
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Important: return the modified config
    config.optimization.minimize = true;
    return config;
  },

  // SASS configuration
  sassOptions: {
    includePaths: ["./pages", "./src"],
  },
};

module.exports = nextConfig;
