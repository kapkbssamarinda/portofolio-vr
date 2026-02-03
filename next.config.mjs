/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Penting agar menjadi file HTML statis
  images: {
    unoptimized: true, // Agar gambar bekerja tanpa server Next.js
  },
};

export default nextConfig;