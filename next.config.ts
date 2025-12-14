import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    swcPlugins: [
      [
        '@swc-contrib/plugin-graphql-codegen-client-preset',
        { artifactDirectory: './graphql/__generated__', gqlTagName: 'gql' },
      ],
    ],
  }
};

export default nextConfig;
