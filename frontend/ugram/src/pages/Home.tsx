import { useGetPublications } from "@/hooks/publications/UseGetPublications.tsx";
import { PublicationsGallery } from "@/components/publication/PublicationsGallery.tsx";
import { LegacyRef, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { UModalOpener } from "@/components/UModal/UModalOpener.tsx";
import { PublicationCreationModalContent } from "@/components/publication/PublicationCreationModalContent.tsx";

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
      <div className={"mainContainer"}>
        <UModalOpener>
          <PublicationCreationModalContent />
        </UModalOpener>
        <div className={"border-2 border-solid border-amber-600 w-full text-amber-600 p-30"}>HEADER TEST</div>
        <PublicationsGallery publications={data?.pages.flatMap((page) => page.data) ?? []} />
        {!isLoading && <div ref={ref as LegacyRef<HTMLDivElement>} className="h-10 bg-transparent" />}
      </div>
    )
  );
}

export { Home };
