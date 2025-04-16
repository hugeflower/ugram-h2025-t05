import { useGetPublications } from "@/hooks/publications/UseGetPublications.tsx";
import { PublicationsGallery } from "@/components/publication/PublicationsGallery.tsx";
import { LegacyRef, useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { SearchBar } from "@/components/inputs/SearchBar.tsx";
import { useGetPublicationsByTag } from "@/hooks/publications/useGetPublicationsByTag.tsx";
import { useGetPublicationsByDesc } from "@/hooks/publications/useGetPublicationsByDesc.tsx";
import { SearchPublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { PopularTags } from "@/components/publication/tags/PopularTags.tsx";
import { useSearchParams } from "react-router";
import { useGetDescriptionSuggestion } from "@/hooks/publications/useGetDescriptionSuggestion.tsx";
import { useGetTagSuggestion } from "@/hooks/publications/useGetTagSuggestion.tsx";

function Home() {
  const [searchParams] = useSearchParams();

  const [searchResult, setSearchResult] = useState("");
  const [searchInput, setSearchInput] = useState(searchParams.get("tag") ? "#" + searchParams.get("tag") : "");
  const [debouncedInputValue, setDebouncedInputValue] = useState("");
  const [isRenderingFeed, setIsRenderingFeed] = useState(true);
  const [isRenderingTag, setIsRenderingTag] = useState(false);
  const [isRenderingDesc, setIsRenderingDesc] = useState(false);

  const {
    data: dataFeed,
    fetchNextPage: fetchNextPageFeed,
    hasNextPage: hasNextPageFeed,
    isLoading: isLoadingFeed,
    refetch: refetchFeed,
  } = useGetPublications(0, 4);
  const {
    data: dataTag,
    fetchNextPage: fetchNextPageTag,
    hasNextPage: hasNextPageTag,
    isLoading: isLoadingTag,
    refetch: refetchTag,
  } = useGetPublicationsByTag(searchResult.substring(1), 0, 4);
  const {
    data: dataDesc,
    fetchNextPage: fetchNextPageDesc,
    hasNextPage: hasNextPageDesc,
    isLoading: isLoadingDesc,
    refetch: refetchDesc,
  } = useGetPublicationsByDesc(searchResult, 0, 4);

  const { data: descSuggestion, refetch: refetchDescSuggestion } = useGetDescriptionSuggestion(searchInput, 4);
  const { data: tagSuggestion, refetch: refetchTagSuggestion } = useGetTagSuggestion(searchInput.substring(1), 4);

  const { ref, inView } = useInView({
    rootMargin: "20px",
  });

  useEffect(() => {
    if (isRenderingFeed) {
      if (inView && hasNextPageFeed) {
        fetchNextPageFeed();
      }
    } else if (isRenderingDesc) {
      if (inView && hasNextPageDesc) {
        fetchNextPageDesc();
      }
    } else if (isRenderingTag) {
      if (inView && hasNextPageTag) {
        fetchNextPageTag();
      }
    }
  }, [inView, hasNextPageFeed, fetchNextPageFeed, hasNextPageTag, fetchNextPageTag, hasNextPageDesc, fetchNextPageDesc]);

  useEffect(() => {
    setSearchInput(searchParams.get("tag") ? "#" + searchParams.get("tag") : "");
    setSearchResult(searchParams.get("tag") ? "#" + searchParams.get("tag") : "");
  }, [searchParams]);

  function handleInput(search: string) {
    setSearchInput(search);
    if (searchInput != "") {
      if (searchInput.startsWith("#")) {
        refetchTagSuggestion();
      } else {
        refetchDescSuggestion();
      }
    }
  }

  useEffect(() => {
    const delayInputTimeoutId = setTimeout(() => {
      setDebouncedInputValue(searchInput);
    }, 500);
    return () => clearTimeout(delayInputTimeoutId);
  }, [searchInput]);

  function reloadTagSearch() {
    refetchTag();
    setIsRenderingTag(true);
    setIsRenderingFeed(false);
    setIsRenderingDesc(false);
  }

  function reloadDescSearch() {
    refetchDesc();
    setIsRenderingDesc(true);
    setIsRenderingFeed(false);
    setIsRenderingTag(false);
  }

  function reloadAll() {
    refetchFeed();
    setIsRenderingFeed(true);
    setIsRenderingTag(false);
    setIsRenderingDesc(false);
  }

  useEffect(() => {
    if (searchResult.startsWith("#")) {
      reloadTagSearch();
    } else if (searchResult) {
      reloadDescSearch();
    } else {
      reloadAll();
    }
  }, [searchResult]);

  return (
    !(isLoadingFeed || isLoadingTag || isLoadingDesc) && (
      <div className={"mainContainer pt-20"}>
        <span className={"flex flex-col items-center"}>
          <h1 className={"pb-36 font-sans font-black text-5xl text-amber-50 drop-shadow"}>Home feed</h1>
        </span>
        <div className={"w-full flex justify-center"}>
          <SearchBar
            value={searchInput}
            onInput={handleInput}
            onSubmit={setSearchResult}
            placeholder="Search by keyword or #tag"
            schema={SearchPublicationSchema}
            suggestions={searchInput.startsWith("#") ? tagSuggestion : descSuggestion}
          />
        </div>
        <PopularTags />
        {isRenderingFeed && <PublicationsGallery publications={dataFeed?.pages.flatMap((page) => page.data) ?? []} />}
        {isRenderingTag && <PublicationsGallery publications={dataTag?.pages.flatMap((page) => page.data) ?? []} />}
        {isRenderingDesc && <PublicationsGallery publications={dataDesc?.pages.flatMap((page) => page.data) ?? []} />}
        {!(isLoadingFeed || isLoadingTag || isLoadingDesc) && <div ref={ref as LegacyRef<HTMLDivElement>} className="h-10 bg-transparent" />}
      </div>
    )
  );
}

export { Home };
