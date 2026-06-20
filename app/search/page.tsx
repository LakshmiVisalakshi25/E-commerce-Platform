import SearchBar from "@/components/SearchBar";
import SearchResults from "@/features/search/SearchResults";

interface Props {
  searchParams: Promise<{
    q?: string;
  }>;
}

export default async function SearchPage({
  searchParams,
}: Props) {
  const params = await searchParams;

  return (
    <main className="max-w-7xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Search Products
      </h1>

      <SearchBar />

      {params.q && (
        <SearchResults
          query={params.q}
        />
      )}

    </main>
  );
}