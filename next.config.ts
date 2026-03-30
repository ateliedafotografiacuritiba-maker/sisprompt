import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Netlify faz shallow clone e não possui .git/FETCH_HEAD
  // Esta função evita o erro "Unable to read file FETCH_HEAD"
  generateBuildId: async () => {
    return process.env.COMMIT_REF ?? `build-${Date.now()}`
  },
};

export default nextConfig;
