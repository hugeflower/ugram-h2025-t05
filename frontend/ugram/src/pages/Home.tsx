import { useGetPublications } from "@/hooks/publications/UseGetPublications.tsx";
import { PublicationsGallery } from "@/components/publication/PublicationsGallery.tsx";
import { LegacyRef, useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { SearchBar } from "@/components/inputs/SearchBar.tsx";

function Home() {
  const { data, fetchNextPage, hasNextPage, isLoading } = useGetPublications(0, 2);
  const [searchResult, setSearchResult] = useState("");
  const { ref, inView } = useInView({
    rootMargin: "20px",
  });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  return (
    !isLoading && (
      <div className={"mainContainer pt-20"}>
        <span className={"flex flex-col items-center"}>
          <h1 className={"pb-36 font-sans font-black text-5xl text-amber-50 drop-shadow"}>Home feed</h1>
        </span>
        <div className={"w-full flex justify-center"}>
          <SearchBar
            searchResult={searchResult}
            onSearch={setSearchResult}
            validation={/.*/}
            maxLength={30}
            placeholder="Search by keyword or #tag"
            errorMessage={"Only alphanumeric characters allowed."}
          />
        </div>
        <PublicationsGallery publications={data?.pages.flatMap((page) => page.data) ?? []} />
        {!isLoading && <div ref={ref as LegacyRef<HTMLDivElement>} className="h-10 bg-transparent" />}
      </div>
    )
  );
}

export { Home };
