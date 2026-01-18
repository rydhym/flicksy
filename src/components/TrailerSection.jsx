import React, { useState } from 'react'
import ReactPlayer from 'react-player'
import { dummyTrailers } from '../assets/assets'
import { PlayCircleIcon } from '@heroicons/react/24/outline'

const TrailersSection = () => {
  const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers[0])

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-44 py-20">
      <p className="text-gray-300 font-medium text-lg max-w-[960px] mx-auto">
        Trailers
      </p>

      {/* Video Player */}
      <div className="mt-6 flex justify-center">
        <ReactPlayer
          url={currentTrailer.videoUrl}
          playing
          muted
          controls
          width="960px"
          height="540px"
          config={{
            youtube: {
              playerVars: {
                origin: window.location.origin,
                autoplay: 1,
                mute: 1,
                playsinline: 1,
              },
            },
          }}
        />
      </div>

      {/* Thumbnails */}
      <div className="group grid grid-cols-4 gap-4 md:gap-8 mt-8 max-w-3xl mx-auto">
        {dummyTrailers.map((trailer) => (
          <div
            key={trailer.image}
            className="relative cursor-pointer transition duration-300 hover:-translate-y-1 group-hover:not-hover:opacity-50"
            onClick={() => setCurrentTrailer(trailer)}
          >
            <img
              src={trailer.image}
              alt="trailer"
              className="rounded-lg w-full h-full object-cover brightness-75"
            />
            <PlayCircleIcon
              strokeWidth={1.6}
              className="absolute top-1/2 left-1/2 w-6 md:w-10 h-6 md:h-10 -translate-x-1/2 -translate-y-1/2 text-white"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrailersSection
