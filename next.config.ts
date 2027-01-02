import type { NextConfig } from "next"; 

const nextConfig: NextConfig = { 
    async rewrites() {
    return [
        {
        source: '/wp-content/uploads/:path*',
        destination: 'https://media.ignitewatersports.com/:path*',
        },
    ];
    },
    eslint: { ignoreDuringBuilds: true },
    typescript: { ignoreBuildErrors: true } 
}; 
    
export default nextConfig;

// import type { NextConfig } from 'next';

// const nextConfig: NextConfig = {
//   output: "export",
//   trailingSlash: true,

//   turbopack: {
//     root: process.cwd(),
//   },

//   typescript: {
//     ignoreBuildErrors: true,
//   },
// };

// export default nextConfig;