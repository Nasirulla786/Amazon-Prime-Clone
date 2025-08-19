// @ts-nocheck
'use client'

import NavBar from "@/components/NavBar";
import Link from "next/link";
import Image from "next/image";
import { results } from "@/data";
import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import auth from "@/services/firebaseAuth";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log(user);
      } else {
        router.push("/login");
      }
    });
  }, []);

  return (
    <div className="bg-[#0f171e] min-h-screen text-white px-0 md:px-0 py-0">
     

      <div className="max-w-screen-xl mx-auto space-y-16 px-4 md:px-8 py-6">
        {/* Section: Drama Movies */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-100 border-b border-gray-700 pb-2 flex items-center gap-2">
            <span className="text-blue-400">🎬</span> Drama Movies
          </h2>
          <div className="flex gap-5 overflow-x-auto scrollbar-hide snap-x scroll-smooth pb-2">
            {results.map((value, idx) => (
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
        </div>

        {/* Section: Action Thrillers */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-100 border-b border-gray-700 pb-2 flex items-center gap-2">
            <span className="text-red-400">🔥</span> Action Thrillers
          </h2>
          <div className="flex gap-5 overflow-x-auto scrollbar-hide snap-x scroll-smooth pb-2">
            {results.map((value, idx) => (
              <div
                key={idx}
                className="w-[180px] h-[270px] rounded-xl overflow-hidden border border-gray-700 hover:border-red-500 hover:scale-105 transition-all duration-300 snap-start shrink-0 shadow-lg group relative"
              >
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
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
