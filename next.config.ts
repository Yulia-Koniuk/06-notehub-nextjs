import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Не створювати файл AGENTS.md під час npm run dev
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
