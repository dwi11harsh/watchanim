import { createAnilistServerClient } from "../anilist/client";

const ANILIST_CLIENT_ID = process.env.ANILIST_CLIENT_ID!;
const ANILIST_CLIENT_SECRET = process.env.ANILIST_CLIENT_SECRET!;
const REDIRECT_URI = `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/callback`;

// Generate a random state string for OAuth
export function generateState(): string {
  return Math.random().toString(36).substring(2, 15);
}

// Get the AniList authorization URL
export function getAuthorizationUrl(state: string): string {
  const params = new URLSearchParams({
    client_id: ANILIST_CLIENT_ID,
    response_type: "code",
    redirect_uri: REDIRECT_URI,
    state,
    scope: "read collections",
  });

  return `https://anilist.co/api/v2/oauth/authorize?${params.toString()}`;
}

// Exchange authorization code for access token
export async function exchangeCodeForToken(
  code: string,
): Promise<{ accessToken: string; expiresIn: number } | null> {
  try {
    const params = new URLSearchParams({
      client_id: ANILIST_CLIENT_ID,
      client_secret: ANILIST_CLIENT_SECRET,
      grant_type: "authorization_code",
      code,
      redirect_uri: REDIRECT_URI,
    });

    const response = await fetch("https://anilist.co/api/v2/oauth/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    const data = await response.json();

    if (data.access_token) {
      return {
        accessToken: data.access_token,
        expiresIn: data.expires_in,
      };
    }

    return null;
  } catch (error) {
    console.error("Token exchange error:", error);
    return null;
  }
}

// Get current user data
export async function getCurrentUser(accessToken: string) {
  const client = createAnilistServerClient();
  const query = `
    query {
      Viewer {
        id
        name
        avatar {
          medium
        }
        bannerImage
        isAdult
        mediaListOptions {
          scoreFormat
        }
        options {
          titleLanguage
        }
      }
    }
  `;

  try {
    const data = await client.request(
      query,
      {},
      {
        Authorization: `Bearer ${accessToken}`,
      },
    );

    // @ts-ignore
    return data.Viewer;
  } catch (error) {
    console.error("Error fetching user data:", error);
    return null;
  }
}
