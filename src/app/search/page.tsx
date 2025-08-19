//@ts-nocheck
import { results } from "@/data";
import Image from "next/image";
import Link from "next/link";

export default function Search({ searchParams }) {
    const params = searchParams.movie || "";

    const showData = results.filter((value) =>
        value.title.toLowerCase().includes(params.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#0f171e] flex flex-col items-center p-10">
            <h1 className="text-3xl font-bold text-white mb-8">
                Search Results{params ? ` for "${params}"` : ""}
            </h1>
            {showData.length === 0 ? (
                <div className="text-gray-400 text-xl mt-20">
                    No movies found.
                </div>
            ) : (
                <div className="flex flex-wrap gap-10 justify-center">
                    {showData.map((value, idx) => (
                        <Link href={`/detail/${value.id}`} key={idx} className="snap-start shrink-0 group">
                            <div className="w-[180px] h-[270px] rounded-xl overflow-hidden border border-gray-700 group-hover:border-blue-500 group-hover:scale-105 transition-all duration-300 shadow-lg relative">
                                <Image
                                    src={`https://image.tmdb.org/t/p/w500${value.poster_path}`}
                                    alt={value.title || "Movie Poster"}
                                    width={200}
                                    height={300}
                                    className="object-cover w-full h-full"
                                />
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-3 py-2 text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition">
                                    {value.title}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
