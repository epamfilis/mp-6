import { NextResponse } from "next/server";

export async function GET() {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const redirectUri = process.env.OAUTH_REDIRECT_URI;

    if (!clientId || !redirectUri) {
        return new Response("Missing environment variables", { status: 500 });
    }

    // builds query string for oauth
    const params = new URLSearchParams({
        client_id: clientId,
        redirect_uri: redirectUri,
        response_type: "code", // informs google we want an authorization code
        // uses openid connect, and userinfo.email and .profile for permission to read email and profile info
        scope: "openid https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile",
    });

    // builds full google auth URL by combining the base URL with the string we built in params
    const googleUrl =
        "https://accounts.google.com/o/oauth2/v2/auth?" + params.toString();

    return NextResponse.redirect(googleUrl);
}
