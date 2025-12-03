import Link from "next/link";

export default function HomePage() {
    return (
        <main className="min-h-screen flex items-center justify-center bg-beige-100">
            <div className="bg-white rounded-xl p-8 mt-4 text-center">
                <h1 className="text-2xl text-black">Sign in with Google</h1>
                <p className="text-black mt-4 mb-4">
                    Click below to sign in with your Google account.
                </p>
                <Link
                    href="/api/oauth/google/start"
                    className="inline-block px-4 py-2 rounded-lg bg-blue-600 text-white font-medium"
                >
                    Sign in with Google
                </Link>
            </div>
        </main>
    );
}
