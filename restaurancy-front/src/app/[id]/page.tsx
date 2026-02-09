import Link from "next/link";

import api from "@/api";

import {RestaurantCard} from "../components/RestaurantCard";

export default async function RestaurantPage({params}: {params: Promise<{ id: string }>} ) {
  const { id } = await params;
  const restaurant = await api.fetch(id);

  return (
    <div className="flex flex-col gap-6">
      <div className="w-full max-w-sm">
        <RestaurantCard restaurant={restaurant} />
      </div>

      <Link
        className="inline-flex w-full max-w-sm items-center justify-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-5 py-2.5 font-medium text-neutral-100 shadow-sm transition-all duration-200 hover:border-neutral-600 hover:bg-neutral-800 focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 focus:ring-offset-black focus:outline-none active:scale-95"
        href="/"
      >
        <span className="text-lg">←</span>
        <span>Volver al inicio</span>
      </Link>
    </div>
  );
}

export async function generateMetadata({params}: {params: Promise<{id: string}>}) {
  const { id } = await params;
  const restaurant = await api.fetch(id);

  return {
    title: `${restaurant.name} — Juancis`,
    description: restaurant.description,
    keywords: ["restaurant", "place", "food", "eat", restaurant.name],
    openGraph: {
      title: `${restaurant.name} — Juancis`,
      description: restaurant.description,
      images: [`/restaurants/${id}/opengraph-image`],
    },
    twitter: {
      card: "summary_large_image",
      title: `${restaurant.name} — Juancis`,
      description: restaurant.description,
      images: [`/restaurants/${id}/opengraph-image`],
    },
  };
}

export async function generateStaticParams() {
  const restaurants = await api.list();

  return restaurants.map((restaurant) => ({
    id: restaurant.id,
  }));
}

export const dynamicParams = true;
