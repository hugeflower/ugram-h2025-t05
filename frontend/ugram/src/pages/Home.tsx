import { useGetPublications } from "@/hooks/publications/UseGetPublications.tsx";
import { PublicationsGallery } from "@/components/publication/PublicationsGallery.tsx";
import { PublicationCreationModal } from "@/components/publication/PublicationCreationModal.tsx";

function Home() {
  const { data } = useGetPublications();

  return (
    <div className={"mainContainer"}>
      <div
        className={
          "border-2 border-solid border-amber-600 w-full text-amber-600 p-30"
        }
      >
        HEADER TEST
        <PublicationCreationModal />
      </div>
      <PublicationsGallery publications={data ?? []} />
    </div>
  );
}

export { Home };
