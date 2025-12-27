/** @type {import('next').NextConfig} */
const nextConfig = {
    // Optimizations for production
    reactStrictMode: true,
    swcMinify: true,
    compress: true,

    // Image optimization
    images: {
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 60,
    },

    // Security headers
    async headers() {
        return [
            {
                source: "/:path*",
                headers: [
                    {
                        key: "X-Content-Type-Options",
                        value: "nosniff",
                    },
                    {
                        key: "X-Frame-Options",
                        value: "DENY",
                    },
                    {
                        key: "X-XSS-Protection",
                        value: "1; mode=block",
                    },
                    {
                        key: "Referrer-Policy",
                        value: "strict-origin-when-cross-origin",
                    },
                ],
            },
        ];
    },

    // Redirect configuration
    async redirects() {
        return [];
    },

    // Rewrite configuration
    async rewrites() {
        return {
            beforeFiles: [],
            afterFiles: [],
            fallback: [],
        };
    },
};

export default nextConfig;
