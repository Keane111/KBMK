/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "pipcwrenqmyaqhoqybmb.storage.supabase.co",
      "pipcwrenqmyaqhoqybmb.supabase.co"
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pipcwrenqmyaqhoqybmb.storage.supabase.co",
        pathname: "/storage/v1/s3/**",
      },
      {
        protocol: "https",
        hostname: "pipcwrenqmyaqhoqybmb.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

module.exports = nextConfig;
