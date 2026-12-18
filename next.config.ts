import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Autorise les sprites hébergés sur GitHub (PokéAPI)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/PokeAPI/sprites/**",
      },
    ],
  },
};

export default nextConfig;
