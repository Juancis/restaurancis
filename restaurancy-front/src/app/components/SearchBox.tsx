"use client";

import Form from "next/form";
import { useRouter, useSearchParams} from "next/navigation";

import {SearchIcon} from "@/components/icons";

export default function SearchBox() {
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const queryValue = formData.get("q");
    const query = typeof queryValue === "string" ? queryValue : "";

    router.push(`/?q=${query}`);
  }


  return (
    <div className="mb-10 flex justify-center">
      <Form
        action={"/"}
        className="group relative flex w-full max-w-2xl items-center"
        onSubmit={handleSubmit}
      >
        <div className="absolute left-5 text-neutral-500 transition-colors group-focus-within:text-yellow-400">
          <SearchIcon className="h-5 w-5" />
        </div>
        <input
          className="h-14 w-full rounded-2xl border border-white/5 bg-neutral-900/50 pr-32 pl-14 text-lg text-white placeholder-neutral-500 backdrop-blur-xl transition-all focus:border-yellow-500/50 focus:bg-neutral-900/80 focus:ring-4 focus:ring-yellow-500/10 focus:outline-none"
          defaultValue={searchParams.get("q") ?? ""}
          name="q"
          placeholder="Busca tu restaurante favorito..."
          type="search"
        />
        <button
          className="absolute right-2 h-10 rounded-xl bg-yellow-400 px-6 font-bold text-black transition-all hover:scale-105 hover:bg-yellow-300 active:scale-95"
          type="submit"
        >
          Buscar
        </button>
      </Form>
    </div>
  );
}
