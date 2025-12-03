import { NextResponse } from "next/server";

// handles incoming requests
export async function GET(request: Request) {
    const url = new URL(request.url);
    const code = url.searchParams.get("code");
    const error = url.searchParams.get("error");

    // respond with 400 when there is an oauth or google error (code)
    if (error) {
        return new Response(`OAuth error`, { status: 400 });
    }

    if (!code) {
        return new Response("code is missing, google failed", { status: 400 });
    }

    // read id and secret from env
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const redirectUri = process.env.OAUTH_REDIRECT_URI;

    // if there are missing environment variables it tells you
    if (!clientId || !clientSecret || !redirectUri) {
        return new Response("no environment variables found", { status: 500 });
    }

    // fetch makes a post request to google oauth2
    // send data with clientID, secret, uri, and grant type which tells google that we want to exchange for a token -
    // after it gets it authorization code
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        body: new URLSearchParams({
            code,
            client_id: clientId,
            client_secret: clientSecret,
            redirect_uri: redirectUri,
            grant_type: "authorization_code",
        }),
    });

    // if it fails,  return the error text that it returns and respond with the 500
    if (!tokenRes.ok) {
        const body = await tokenRes.text();
        console.error("Token exchange failed:", body);
        return new Response("Failed to exchange code for tokens", { status: 500 });
    }

    // if success parse response token
    const tokenData = await tokenRes.json();

    // calls userinfo endpoint to get details about the profile that is loggin in
    const userInfoRes = await fetch(
        "https://openidconnect.googleapis.com/v1/userinfo",
        {
            headers: { Authorization: `Bearer ${tokenData.access_token}` },
        }
    );

    if (!userInfoRes.ok) {
        const body = await userInfoRes.text();
        console.error("Userinfo fetch failed:", body);
        return new Response("Failed to fetch user info", { status: 500 });
    }

    // if success return name, email and profile picture if they exist.
    const profile = (await userInfoRes.json()) as {
        name?: string;
        email?: string;
        picture?: string;
    };

    // create new query params that are shipped to the profile page, which has the styling and everything to display it
    const params = new URLSearchParams({
        name: profile.name ?? "",
        email: profile.email ?? "",
        picture: profile.picture ?? "",
    });

    // URL constructor for the profile page
    const redirectUrl = new URL(`/profile?${params.toString()}`, url.origin);

    // respond with a redirect to profile page, user browser goes to that profile URL and profile page reads it
    return NextResponse.redirect(redirectUrl);
}
