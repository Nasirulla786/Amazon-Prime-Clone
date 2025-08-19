//@ts-nocheck
'use client'
import { results } from "@/data";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function Detail({ params }) {
    const { id } = params;

    let movie = results.find((value) => {
        return value.id == id;
    });

    const [isAdded, setIsAdded] = useState(false);

    useEffect(() => {
        // Check if movie is already in favorites on mount
        const res = JSON.parse(localStorage.getItem("movie")) || [];
        if (res.find((item) => item.id == id)) {
            setIsAdded(true);
        }
    }, [id]);

    function addtocart(id) {
        let res = JSON.parse(localStorage.getItem("movie")) || [];
        if (!res.find((item) => item.id == id)) {
            res.push(movie);
            localStorage.setItem("movie", JSON.stringify(res));
            setIsAdded(true);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0f0f0f] via-[#1a1a1a] to-[#0f0f0f] text-white p-6 flex ">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
                <div className="rounded-2xl overflow-hidden shadow-lg shadow-[#444]/50">
                    <Image
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        width={500}
                        height={750}
                        className="w-full h-auto object-cover"
                    />
                </div>

                <div className="md:col-span-2 space-y-6">
                    <h1 className="text-4xl font-bold text-cyan-400 border-b border-gray-700 pb-4">
                        {movie.title}
                    </h1>

                    <p className="text-lg text-gray-300 leading-relaxed">
                        {movie.overview}
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-4">
                        <div className="bg-[#1e1e1e] rounded-xl p-4 border border-gray-700">
                            <p className="text-sm text-gray-400">Release Date</p>
                            <p className="text-xl font-semibold text-white">{movie.release_date}</p>
                        </div>
                        <div className="bg-[#1e1e1e] rounded-xl p-4 border border-gray-700">
                            <p className="text-sm text-gray-400">Rating</p>
                            <p className="text-xl font-semibold text-white">⭐ {movie.vote_average.toFixed(1)} / 10</p>
                        </div>
                        <div className="bg-[#1e1e1e] rounded-xl p-4 border border-gray-700">
                            <p className="text-sm text-gray-400">Votes</p>
                            <p className="text-xl font-semibold text-white">{movie.vote_count.toLocaleString()}</p>
                        </div>
                    </div>

                    <div className="mt-6 text-sm text-gray-400">
                        <p><span className="text-gray-500">Language:</span> {movie.original_language.toUpperCase()}</p>
                        <p><span className="text-gray-500">Adult:</span> {movie.adult ? 'Yes' : 'No'}</p>
                        <p><span className="text-gray-500">Movie ID:</span> {movie.id}</p>
                    </div>

                    <div>
                        <button
                            onClick={() => addtocart(movie?.id)}
                            disabled={isAdded}
                            className={`bg-yellow-400 w-[200px] h-[40px] text-black cursor-pointer rounded flex items-center justify-center ${isAdded ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            {isAdded ? "Added to favorite" : "Add To favorite"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
