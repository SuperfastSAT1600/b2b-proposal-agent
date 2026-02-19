/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['pdf-parse'],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'oaidalleapiprodscus.blob.core.windows.net',
      },
    ],
  },
  webpack: (config, { isServer, webpack: wp }) => {
    if (!isServer) {
      // pptxgenjs uses node: protocol imports (node:https, node:http, etc.)
      // Strip the node: prefix so webpack's fallback can handle them as empty modules
      config.plugins.push(
        new wp.NormalModuleReplacementPlugin(/^node:/, (resource) => {
          resource.request = resource.request.replace(/^node:/, '');
        }),
      );
      config.resolve.fallback = {
        ...config.resolve.fallback,
        https: false,
        http: false,
        url: false,
        zlib: false,
        stream: false,
        fs: false,
        path: false,
        buffer: false,
      };
    }
    return config;
  },
};

export default nextConfig;
