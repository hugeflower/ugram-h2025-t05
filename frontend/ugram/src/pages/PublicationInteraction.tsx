import { useSearchParams } from "react-router";
import { useGetPublicationById } from "@/hooks/publications/UseGetPublicationById.tsx";
import { CommentsThread } from "@/components/publication/comments/CommentsThread.tsx";
import { Input } from "@material-tailwind/react";
import { Description } from "@/components/publication/description/Description.tsx";
import { CommentButton } from "@/components/publication/comments/CommentButton.tsx";
import { ReactionButton } from "@/components/publication/inputs/ReactionButton.tsx";
import { useEffect, useState } from "react";
import { useAddPublicationReaction } from "@/hooks/publications/UseAddPublicationReaction.tsx";
import { useUser } from "@/contexts/UserContext.tsx";

function PublicationInteraction() {
  const { userId } = useUser();
  const [searchParams] = useSearchParams();
  const publicationId = searchParams.get("id");
  const { data: publication, isLoading } = useGetPublicationById(publicationId ?? "");

  const [reacted, setReacted] = useState(false);
  const { mutate: mutateReaction } = useAddPublicationReaction();

  function handleReaction() {
    if (!reacted) {
      mutateReaction(publication.id);
    } else {
      setReacted(true);
    }
  }

  return (
    !isLoading && (
      <>
        <div className={"pt-20"}>
          <div className="flex flex-col md:items-start items-center justify-center md:max-w-15/16 lg:max-w-7/8 xl:max-w-5/8 m-10 md:m-auto md:flex-row bg-zinc-950 p-4 md:p-10 gap-5 rounded-3xl shadow-lg border-1">
            <div className={"md:w-1/2 ml-4 mr-4 lg:ml-0 lg:mr:0"}>
              <div className={"aspect-square"}>
                <img src={publication.pictureUrl} alt={publication.description} className={"rounded-3xl w-full h-full object-cover"} />
              </div>
            </div>
            <div className={"bg-zinc-950 md:w-1/2 w-15/16 h-full flex flex-col gap-4"}>
              <div className={"flex justify-between text-amber-50 font-[Roboto] font-normal text-xs p-1"}>
                <span>{publication.username}</span>
                <span>{publication.creationDate.split("T")[0]}</span>
              </div>
              <Description description={publication.description} />
              <div className={"flex flex-row gap-2 pt-3"}>
                <CommentButton />
                <span>{publication.comments.length}</span>
                <ReactionButton onClick={handleReaction} reacted={reacted} />
                <span>{publication.reactions.length}</span>
              </div>
              <CommentsThread comments={publication?.comments}></CommentsThread>
              <Input type={"text"} placeholder="Type you comment here..." className={"border-amber-50 border-2"} />
            </div>
          </div>
        </div>
      </>
    )
  );
}

export { PublicationInteraction };
