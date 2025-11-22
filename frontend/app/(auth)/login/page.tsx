import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
    return (
        <div className="min-h-screen flex bg-black text-white">
            {/* Left Side - Art */}
            <div className="hidden lg:flex w-1/2 relative bg-[#0A0A0A] items-center justify-center overflow-hidden border-r border-white/10">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20" />
                <div className="relative z-10 p-12">
                    <h2 className="text-5xl font-bold tracking-tighter mb-6">Welcome back<br />to the Crate.</h2>
                    <p className="text-neutral-400 text-lg max-w-md">
                        Continue your search for the perfect sound. Your collection is waiting.
                    </p>
                </div>
                {/* Abstract Shapes */}
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 md:p-24 relative">
                <Link href="/" className="absolute top-8 left-8 text-neutral-500 hover:text-white flex items-center gap-2 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back
                </Link>

                <div className="max-w-md w-full mx-auto space-y-8">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tight">Log in</h1>
                        <p className="text-neutral-500">Enter your email below to login to your account</p>
                    </div>

                    <form className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-300">Email</label>
                            <input
                                type="email"
                                placeholder="producer@example.com"
                                className="w-full bg-[#121212] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-neutral-600 focus:outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-300">Password</label>
                            <input
                                type="password"
                                className="w-full bg-[#121212] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>

                        <Link href="/dashboard" className="block w-full bg-white text-black font-bold rounded-lg px-4 py-3 text-center hover:bg-neutral-200 transition-colors">
                            Sign In
                        </Link>
                    </form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-white/10" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-black px-2 text-neutral-500">Or continue with</span>
                        </div>
                    </div>

                    <button className="w-full bg-[#121212] border border-white/10 rounded-lg px-4 py-3 text-white font-medium hover:bg-[#1A1A1A] transition-colors flex items-center justify-center gap-2">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" /></svg>
                        Google
                    </button>

                    <p className="text-center text-sm text-neutral-500">
                        Don't have an account? <Link href="/signup" className="text-white hover:underline">Sign up</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
