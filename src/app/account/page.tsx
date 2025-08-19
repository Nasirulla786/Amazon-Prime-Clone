'use client'

import { logout } from "@/services/firebaseAuth"
import { useRouter } from "next/navigation";

export default function Account() {
    const router = useRouter();

    async function handleLogout() {
        await logout();
        alert("Logout Successfully");
        router.push('/signup');
    }

    return (
        <div className="flex items-center justify-center flex-col gap-16 mt-52">
            <h1 className="text-4xl font-bold text-white">Your Account Page</h1>
            <button
                onClick={handleLogout}
                className="bg-sky-500 hover:bg-sky-600 text-white w-40 h-12 rounded flex items-center justify-center cursor-pointer font-semibold transition"
            >
                Log Out
            </button>
        </div>
    );
}
