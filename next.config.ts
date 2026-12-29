import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   images: {
    domains: ['lh3.googleusercontent.com',"image.tmdb.org", 'i.ytimg.com','i.ebayimg.com', 'example.com','via.placeholder.com','ik.imagekit.io','i.discogs.com','image-cdn-ak.spotifycdn.com','i.scdn.co', 'mosaic.scdn.co'], // ✅ allow TMDB, YouTube images
  },
  // Old addresses that people and search engines may still use.
  async redirects() {
    return [
      { source: "/AboutPage", destination: "/about", permanent: true },
      { source: "/cookie-policy", destination: "/privacy", permanent: true },
    ];
  },
};

export default nextConfig;
