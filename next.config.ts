import type { NextConfig } from "next"; const nextConfig: NextConfig = { eslint: { ignoreDuringBuilds: true }, typescript: { ignoreBuildErrors: true } }; export default nextConfig;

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