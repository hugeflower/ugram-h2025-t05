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
        <div className="flex flex-col md:items-start items-center justify-center md:max-w-15/16 lg:max-w-3/4 xl:max-w-1/2 m-auto md:flex-row">
          <div className={"md:w-1/2 ml-4 mr-4 lg:ml-0 lg:mr:0"}>
            <Publication publication={publication} />
          </div>
          <div className={"bg-zinc-950 md:w-1/2 h-full"}>
            <CommentsThread comments={publication?.comments}></CommentsThread>
          </div>
        </div>
      </>
    )
  );
}

export { PublicationInteraction };
