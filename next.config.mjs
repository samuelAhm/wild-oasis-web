/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: ['@supabase/supabase-js'],
    images: {
        remotePatterns: [new URL('https://ywgmhoapmhjzmmxgtbse.supabase.co/storage/v1/object/public/cabin-images/**')],
    },

    // output: "export",
};

export default nextConfig;
