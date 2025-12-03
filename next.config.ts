import type { NextConfig } from "next";

// for image to work with Google image domain
const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "lh3.googleusercontent.com",
            },
        ],
    },
};



export default nextConfig;
