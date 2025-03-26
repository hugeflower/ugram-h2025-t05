import { useSearchParams } from "react-router";
import { useGetPublicationById } from "@/hooks/publications/UseGetPublicationById.tsx";
import { Publication } from "@/components/publication/Publication.tsx";
import { CommentsThread } from "@/components/publication/CommentsThread.tsx";

function PublicationInteraction() {
  const [searchParams] = useSearchParams();
  const publicationId = searchParams.get("id");
  const { data: publication, isLoading } = useGetPublicationById(publicationId ?? "");
  return (
    !isLoading && (
      <>
          <div className="flex items-center justify-center">
              <div>
                  <Publication publication={publication} />
              </div>
              <div className={"bg-gray-800"}>
                  <CommentsThread></CommentsThread>
              </div>
          </div>
      </>
    )
  );
}

export { PublicationInteraction };
