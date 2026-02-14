"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
    const router = useRouter();
    const [userId, setUserId] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            // Direct login with email for now, assuming UserID is email or linked
            const { data, error: authError } = await supabase.auth.signInWithPassword({
                email: userId,
                password: password,
            });

            if (authError) throw authError;

            if (data.user) {
                // Fetch role
                const { data: userData, error: userError } = await supabase
                    .from("users")
                    .select("role")
                    .eq("id", data.user.id) // Assuming linking by ID
                    .single();

                if (userError) {
                    console.error("User role fetch error:", userError);
                    // Fallback based on metadata or just to dashboard
                    router.push("/dashboard");
                } else {
                    if (userData?.role === 'admin') router.push("/admin/dashboard");
                    else if (userData?.role === 'staff') router.push("/staff/dashboard");
                    else router.push("/student/dashboard");
                }
            }
        } catch (err: any) {
            setError(err.message || "Invalid credentials");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white/10 p-8 shadow-2xl backdrop-blur-lg border border-white/20">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold text-white mb-2">Campus Chaos</h1>
                    <p className="text-gray-200">Coordinator Portal</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-200" htmlFor="userid">
                            Email / User ID
                        </label>
                        <input
                            id="userid"
                            type="text"
                            placeholder="user@campus.edu"
                            className="w-full rounded-lg bg-white/5 border border-white/10 p-3 text-white placeholder:text-gray-400 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 transition"
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-200" htmlFor="password">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                className="w-full rounded-lg bg-white/5 border border-white/10 p-3 text-white placeholder:text-gray-400 focus:border-purple-400 focus:outline-none focus:ring-1 focus:ring-purple-400 transition"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center space-x-2 text-gray-200 cursor-pointer">
                            <input type="checkbox" className="rounded border-gray-600 bg-white/10 text-purple-500 focus:ring-purple-500" />
                            <span>Remember me</span>
                        </label>
                        <a href="#" className="text-purple-300 hover:text-purple-200 transition">Forgot password?</a>
                    </div>

                    {error && (
                        <div className="p-3 rounded-lg bg-red-500/20 border border-red-500/50 text-red-200 text-sm">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 p-3 font-semibold text-white shadow-lg transition hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                Logging in...
                            </>
                        ) : (
                            "Sign In"
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
