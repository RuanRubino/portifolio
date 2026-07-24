import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite que o JavaScript (HMV) carregue via rede Wi-Fi!
  experimental: {
    // Para versões Next.js mais novas que bloqueiam conexões externas
  },
  allowedDevOrigins: ['192.168.1.241']
};

export default nextConfig;
