import { getSession } from "@/lib/session";
import { logoutAction } from "@/app/actions/auth";
import Link from "next/link";
import { User, LogOut, ShieldCheck } from "lucide-react";

export default async function Home() {
    const session = await getSession();

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-gray-50 dark:bg-black text-gray-900 dark:text-white transition-colors duration-300">
            <div className="w-full max-w-2xl p-8 space-y-8 bg-white rounded-3xl shadow-2xl dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-center">
                <div className="flex justify-center">
                    <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-2xl animate-bounce">
                        <ShieldCheck className="w-12 h-12 text-blue-600 dark:text-blue-400" />
                    </div>
                </div>

                <div className="space-y-4">
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                        {session ? `Hello, ${session.user.name}!` : "Secure Entry System"}
                    </h1>
                    <p className="text-lg text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                        {session
                            ? "You are securely logged in. Your session is protected with industry-standard encryption."
                            : "A powerful, clean, and secure authentication system built with Next.js and MongoDB."}
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    {session ? (
                        <form action={logoutAction}>
                            <button
                                type="submit"
                                className="inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 bg-red-600 text-white hover:bg-red-700 h-12 px-8 shadow-lg shadow-red-500/20"
                            >
                                <LogOut className="mr-2 h-4 w-4" />
                                Sign Out
                            </button>
                        </form>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 h-12 px-8 w-full sm:w-auto shadow-lg shadow-blue-500/20"
                            >
                                Sign In
                            </Link>
                            <Link
                                href="/signup"
                                className="inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2 bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 h-12 px-8 w-full sm:w-auto shadow-sm dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700"
                            >
                                Create Account
                            </Link>
                        </>
                    )}
                </div>

                {session && (
                    <div className="pt-8 border-t border-gray-100 dark:border-gray-800">
                        <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                            <User className="w-4 h-4" />
                            <span>Logged in as <strong>{session.user.email}</strong></span>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
