"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function StudentDashboard() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.push("/login");
            } else {
                setUser(session.user);
            }
            setLoading(false);
        };
        checkUser();
    }, [router]);

    if (loading) return (
        <div className="flex h-screen items-center justify-center bg-gray-900 text-white">
            <Loader2 className="animate-spin text-purple-500" size={48} />
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-950 p-8 text-white">
            <header className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                        Student Dashboard
                    </h1>
                    <p className="text-gray-400">Welcome back, {user?.email}</p>
                </div>
                <button
                    onClick={async () => {
                        await supabase.auth.signOut();
                        router.push("/login");
                    }}
                    className="rounded-lg bg-gray-800 px-4 py-2 hover:bg-gray-700 transition"
                >
                    Sign Out
                </button>
            </header>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {/* Quick Stats Cards */}
                <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                    <h3 className="text-sm text-gray-400">Attendance</h3>
                    <p className="mt-2 text-3xl font-bold text-green-400">85%</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                    <h3 className="text-sm text-gray-400">Today's Classes</h3>
                    <p className="mt-2 text-3xl font-bold text-blue-400">4</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                    <h3 className="text-sm text-gray-400">Pending Assignments</h3>
                    <p className="mt-2 text-3xl font-bold text-yellow-400">2</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                    <h3 className="text-sm text-gray-400">Complaints</h3>
                    <p className="mt-2 text-3xl font-bold text-purple-400">0</p>
                </div>
            </div>

            {/* Placeholder for Timetable/Recent Activity */}
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                    <h2 className="mb-4 text-xl font-semibold">Today's Schedule</h2>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between rounded-lg bg-white/5 p-4">
                            <div>
                                <p className="font-medium">Data Structures</p>
                                <p className="text-sm text-gray-400">10:00 AM - 11:00 AM</p>
                            </div>
                            <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs text-green-400">Ongoing</span>
                        </div>
                        {/* More items */}
                    </div>
                </div>
            </div>
        </div>
    );
}
