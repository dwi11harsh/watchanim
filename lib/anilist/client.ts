import { GraphQLClient } from "graphql-request";

const ANILIST_API_URL = "https://graphql.anilist.co";

// Create a GraphQL client that handles auth
export const createAnilistClient = (accessToken?: string) => {
  return new GraphQLClient(ANILIST_API_URL, {
    headers: accessToken
      ? { Authorization: `Bearer ${accessToken}` }
      : undefined,
  });
};

// For server-side usage with consistent user agent
export const createAnilistServerClient = () => {
  return new GraphQLClient(ANILIST_API_URL, {
    headers: {
      "User-Agent": "YourAppName (contact@example.com)",
    },
  });
};
