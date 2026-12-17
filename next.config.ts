import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    '192.168.43.134',
    'localhost',
  ],
  env: {
    NEXT_PUBLIC_SUBGRAPH_URL: 'https://api.goldsky.com/api/public/project_cmxrbikamphqr01wzcy79gorn/subgraphs/crowdfund-staking-base/v1/gn',
  },
};

export default nextConfig;
