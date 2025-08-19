//@ts-nocheck
'use client'
import { useEffect, useState } from "react"
import Image from "next/image"

export default function Page() {
    const [showFvt, setShowFvt] = useState([]);

    useEffect(() => {
        // Get favorite movies from localStorage
        const reciveData = JSON.parse(localStorage.getItem("movie")) || [];
        setShowFvt(reciveData);
    }, []);

    function removeFvt(id) {
        const local = JSON.parse(localStorage.getItem("movie")) || [];
        const updatedData = local.filter((value) => value.id !== id);
        localStorage.setItem("movie", JSON.stringify(updatedData));
        setShowFvt(updatedData);
    }

    return (
        <div className="flex flex-col items-center justify-center p-10 min-h-screen bg-[#0f171e]">
            <h1 className="text-3xl font-bold text-white mb-8">Your Favorite Movies</h1>
            {showFvt.length === 0 ? (
                <div className="text-gray-400 text-xl mt-20">No favorite movies found.</div>
            ) : (
                <div className="flex flex-wrap gap-10 justify-center">
                    {showFvt.map((value, idx) => (
                        <div key={idx} className="flex flex-col items-center">
                            <div className="w-[180px] h-[270px] rounded-xl overflow-hidden border border-gray-700 hover:border-red-500 hover:scale-105 transition-all duration-300 shadow-lg">
                                <Image
                                    src={`https://image.tmdb.org/t/p/w500${value.poster_path}`}
                                    alt={value.title || "Movie Poster"}
                                    width={200}
                                    height={300}
                                    className="object-cover w-full h-full"
                                />
                            </div>
                            <div className="mt-2 text-white font-semibold text-center">{value.title}</div>
                            <button
                                onClick={() => removeFvt(value.id)}
                                className="bg-yellow-400 w-[180px] h-[36px] mt-2 text-black cursor-pointer rounded flex items-center justify-center font-semibold hover:bg-yellow-300 transition"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
