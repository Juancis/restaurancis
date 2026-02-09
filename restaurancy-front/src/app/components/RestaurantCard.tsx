"use client";

import Link from "next/link";

import {Restaurant} from "@/types";

import {getStarScore} from "@/tools/tools";
import {StarIcon, MapPinIcon, ArrowRightIcon} from "@/components/icons";

export const RestaurantCard = ({restaurant}: {restaurant: Restaurant}) => {
  const {name, description, address, score, ratings, image} = restaurant;
  const {fullStars, halfStar, emptyStars} = getStarScore(score);

  return (
    <Link className="group block h-full w-full" href={`/${restaurant.id}`}>
      <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/5 bg-neutral-900 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-yellow-500/30 hover:shadow-yellow-500/20">
        {/* Image Container */}
        <div className="relative h-72 w-full overflow-hidden">
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-neutral-900 via-neutral-900/20 to-transparent" />
          <img
            alt={name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
            src={image}
          />

          {/* Floating Badge */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-sm font-bold text-yellow-400 shadow-lg backdrop-blur-xl transition-all duration-300 group-hover:border-yellow-400 group-hover:bg-yellow-400 group-hover:text-black">
            <span className="text-xs">★</span>
            <span>{score}</span>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-20 -mt-20 flex flex-1 flex-col p-5">
          {/* Card Body */}
          <div className="flex flex-1 flex-col rounded-2xl border border-white/5 bg-neutral-900/95 p-5 shadow-xl backdrop-blur-md transition-colors duration-300 group-hover:bg-neutral-900/98">
            <div className="mb-3">
              <h2 className="line-clamp-1 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-yellow-400">
                {name}
              </h2>
              <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-neutral-400">
                <MapPinIcon />
                <span className="truncate">{address}</span>
              </div>
            </div>

            <p className="mb-6 line-clamp-2 flex-1 text-sm leading-relaxed text-neutral-300">
              {description}
            </p>

            <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-0.5 text-yellow-400">
                  {Array.from({length: fullStars}).map((_, i) => (
                    <StarIcon key={`full-${i.toString()}`} variant="full" />
                  ))}
                  {halfStar && <StarIcon variant="half" />}
                  {Array.from({length: emptyStars}).map((_, i) => (
                    <StarIcon key={`empty-${i.toString()}`} variant="empty" />
                  ))}
                </div>
                <span className="text-xs font-medium text-neutral-500">{ratings} opiniones</span>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-yellow-400 group-hover:text-black">
                <ArrowRightIcon />
              </div>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};
