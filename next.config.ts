import type { NextConfig } from "next";

// Only optimize images from our own bucket: "/v0/b/**" would accept any Firebase project.
const storageBucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?.trim();

const nextConfig: NextConfig = {
    turbopack: {
        root: __dirname,
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "avatars.githubusercontent.com",
                port: "",
                pathname: "/**",
            },
            ...(storageBucket
                ? [
                      {
                          protocol: "https" as const,
                          hostname: "firebasestorage.googleapis.com",
                          port: "",
                          pathname: `/v0/b/${storageBucket}/o/**`,
                      },
                  ]
                : []),
            {
                protocol: "https",
                hostname: "lh3.googleusercontent.com",
                port: "",
                pathname: "/**",
            },
        ],
    },
};

export default nextConfig;
