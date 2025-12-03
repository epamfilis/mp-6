import Link from "next/link";
import Image from "next/image";

// promises parameter which gives an object that can contain name, email, or picture from the query string
type ProfilePageProps = {
    searchParams: Promise<{
        name?: string;
        email?: string;
        picture?: string;
    }>;
};

export default async function ProfilePage({ searchParams }: ProfilePageProps) {
    const params = await searchParams;

    // extract values from params
    const name = params.name || "No name provided";
    const email = params.email || "No email provided";
    const picture = params.picture || "";

    return (
        <main className="min-h-screen bg-black flex items-center justify-center px-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 flex flex-col items-center gap-5">
                <h1 className="text-2xl text-black">
                    Signed in with Google
                </h1>

                <div className="rounded-full overflow-hidden border border-black">
                    <Image
                        src={picture}
                        alt="Profile Picture"
                        width={100}
                        height={100}
                    />
                </div>

                <div className="mt-1 text-center">
                    <p className="text-lg text-black">{name}</p>
                    <p className="text-sm text-black">{email}</p>
                </div>

                <div className="mt-6 flex gap-3">
                    <Link
                        href="/"
                        className="px-4 py-2 rounded-lg bg-amber-100 text-black text-sm font-medium"
                    >
                        Back home
                    </Link>
                </div>

            </div>
        </main>
    );
}
