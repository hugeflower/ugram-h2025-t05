import { useGetPublications } from "@/hooks/publications/UseGetPublications.tsx";
import { PublicationsGallery } from "@/components/publication/PublicationsGallery.tsx";
import { LegacyRef, useEffect } from "react";
import { useInView } from "react-intersection-observer";

function Home() {
  const { data, fetchNextPage, hasNextPage, isLoading } = useGetPublications(0, 2);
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
            <h1 className={"pb-36 font-sans font-black text-5xl text-amber-50 drop-shadow"}>User list</h1>
          </span>
        <PublicationsGallery publications={data?.pages.flatMap((page) => page.data) ?? []} />
        {!isLoading && <div ref={ref as LegacyRef<HTMLDivElement>} className="h-10 bg-transparent" />}
      </div>
    )
  );
}

export { Home };
