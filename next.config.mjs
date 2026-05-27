/** @type {import('next').NextConfig} */
const nextConfig = {
  // Оптимизация для продакшена
  reactStrictMode: true,
  
  // Сжатие ответов
  compress: true,
  
  // Кэширование статических активов
  experimental: {
    optimizePackageImports: ['@heroicons/react'],
  },
};

export default nextConfig;
