import api from "@/api";

import {RestaurantCard} from "./components/RestaurantCard";
import SearchBox from "./components/SearchBox";
import {NotFound} from "./components/NotFound";

export default async function Home({searchParams}: {searchParams: Promise<{q: string}>}) {
  const {q} = await searchParams;
  const restaurants = await api.search(q);

  return (
    <section>
      <SearchBox />
      {restaurants.length > 0 ? (
        <section className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </section>
      ) : (
        <NotFound />
      )}
    </section>
  );
}
