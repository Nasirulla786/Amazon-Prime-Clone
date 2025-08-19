// @ts-nocheck
'use client'

export default function Loading() {
  return (
    <div className="bg-[#0f171e] min-h-screen text-white px-4 md:px-8 py-6">
      <div className="max-w-screen-xl mx-auto space-y-16 animate-pulse">

        {/* Loading Header */}
        <div className="h-10 w-1/3 bg-gray-700 rounded-md" />

        {/* Loading Section - Drama Movies */}
        <div className="space-y-6">
          <div className="h-6 w-1/4 bg-gray-600 rounded" />
          <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-2">
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="w-[180px] h-[270px] rounded-xl bg-gray-700 shrink-0"
                />
              ))}
          </div>
        </div>

        {/* Loading Section - Action Thrillers */}
        <div className="space-y-6">
          <div className="h-6 w-1/4 bg-gray-600 rounded" />
          <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-2">
            {Array(6)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="w-[180px] h-[270px] rounded-xl bg-gray-700 shrink-0"
                />
              ))}
          </div>
        </div>

      </div>
    </div>
  );
}
