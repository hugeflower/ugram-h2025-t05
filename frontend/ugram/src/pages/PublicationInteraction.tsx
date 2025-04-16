import { useNavigate, useSearchParams } from "react-router";
import { useGetPublicationById } from "@/hooks/publications/UseGetPublicationById.tsx";
import { CommentsThread } from "@/components/publication/comments/CommentsThread.tsx";
import { Description } from "@/components/publication/description/Description.tsx";
import { CommentButton } from "@/components/publication/comments/CommentButton.tsx";
import { ReactionButton } from "@/components/publication/inputs/ReactionButton.tsx";
import { useEffect, useState } from "react";
import { useAddPublicationReaction } from "@/hooks/publications/UseAddPublicationReaction.tsx";
import { useUser } from "@/contexts/UserContext.tsx";
import { ArrowUturnLeftIcon } from "@heroicons/react/16/solid";
import { CommentInputForm } from "@/components/publication/comments/CommentInputForm.tsx";
import ReactGA from "react-ga4";

function PublicationInteraction() {
  const [searchParams] = useSearchParams();
  const publicationId = searchParams.get("id") ?? "";
  const [reacted, setReacted] = useState(false);
  const navigate = useNavigate();
  const { mutate: mutateReaction } = useAddPublicationReaction();
  const { data: publication, isLoading } = useGetPublicationById(publicationId);
  const { userId } = useUser();

  function handleReaction() {
    ReactGA.event({
      category: "Reaction",
      action: "Clicked on reaction in publication page",
    });
    if (!reacted && publication) {
      mutateReaction(publication.id);
    } else {
      setReacted(true);
    }
  }

  useEffect(() => {
    if (publication?.reactions) {
      const alreadyReacted: boolean = publication.reactions.some((reaction) => reaction.userId === userId);
      setReacted(alreadyReacted);
    }
  }, [publication?.reactions, userId]);

  return (
    publication &&
    !isLoading && (
      <>
        <div className={"md:pt-20"}>
          <div className="flex flex-col md:items-start items-center justify-center md:max-w-15/16 lg:max-w-7/8 xl:max-w-5/8 m-4 md:m-auto md:flex-row bg-zinc-950 p-4 md:p-10 gap-5 rounded-3xl shadow-lg border-1">
            <div className={"md:w-1/2 ml-4 mr-4 lg:ml-0 lg:mr:0"}>
              <div>
                <span className={"flex gap-1 cursor-pointer text-amber-50"} onClick={() => navigate("/")}>
                  <ArrowUturnLeftIcon className={"w-4"} /> Return to home
                </span>
                <img src={publication.pictureUrl} alt={publication.description} className={"rounded-3xl w-full h-full object-cover aspect-square"} />
              </div>
            </div>
            <div className={"bg-zinc-950 md:w-1/2 w-15/16 h-screen md:h-full flex flex-col gap-1 md:aspect-square"}>
              <div className={"flex justify-between text-amber-50 font-[Roboto] font-normal text-xs"}>
                <span>{publication.username}</span>
                <span>{publication.creationDate.split("T")[0]}</span>
              </div>
              <Description description={publication.description} />
              <div className={"flex flex-row gap-2 pb-2 justify-end"}>
                <CommentButton counter={publication.comments.length} className={"flex flex-row gap-1"} />
                <ReactionButton onClick={handleReaction} reacted={reacted} counter={publication.reactions.length} className={"flex flex-row gap-1"} />
              </div>
              <CommentInputForm publicationId={publication.id} />
              <CommentsThread comments={publication.comments}></CommentsThread>
            </div>
          </div>
        </div>
      </>
    )
  );
}

export { PublicationInteraction };
