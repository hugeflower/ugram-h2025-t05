import { useSearchParams } from "react-router";
import { useGetPublicationById } from "@/hooks/publications/UseGetPublicationById.tsx";
import { CommentsThread } from "@/components/publication/comments/CommentsThread.tsx";
import { Description } from "@/components/publication/description/Description.tsx";
import { CommentButton } from "@/components/publication/comments/CommentButton.tsx";
import { ReactionButton } from "@/components/publication/inputs/ReactionButton.tsx";
import { useEffect, useState } from "react";
import { useAddPublicationReaction } from "@/hooks/publications/UseAddPublicationReaction.tsx";
import { useUser } from "@/contexts/UserContext.tsx";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { CreateCommentContentSchema, CreateCommentInput } from "@/api/schemas/publications/commentSchema.ts";
import { useCreatePublicationComment } from "@/hooks/publications/UseCreatePublicationComment.tsx";

function PublicationInteraction() {
  const [searchParams] = useSearchParams();
  const publicationId = searchParams.get("id");
  const [commentInput, setCommentInput] = useState("");
  const [inputError, setInputError] = useState("");
  const [reacted, setReacted] = useState(false);
  const { mutate: mutateReaction } = useAddPublicationReaction();
  const { data: publication, isLoading } = useGetPublicationById(publicationId);
  const { mutate: mutateComment } = useCreatePublicationComment();
  const { userId } = useUser();

  function handleReaction() {
    if (!reacted && publication) {
      mutateReaction(publication.id);
    } else {
      setReacted(true);
    }
  }

  function handleCommentButton(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (publication) {
      const body: CreateCommentInput = {
        publicationId: publication.id,
        content: commentInput,
      };

      const validation = CreateCommentContentSchema.safeParse(commentInput);
      if (!validation.success) {
        setInputError(validation.error.issues[0].message);
      } else {
        mutateComment(body);
        setInputError("");
        setCommentInput("");
      }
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
          <div className="flex flex-col md:items-start items-center justify-center md:max-w-15/16 lg:max-w-7/8 xl:max-w-5/8 m-10 md:m-auto md:flex-row bg-zinc-950 p-4 md:p-10 gap-5 rounded-3xl shadow-lg border-1">
            <div className={"md:w-1/2 ml-4 mr-4 lg:ml-0 lg:mr:0"}>
              <div>
                <img src={publication.pictureUrl} alt={publication.description} className={"rounded-3xl w-full h-full object-cover aspect-square"} />
              </div>
            </div>
            <div className={"bg-zinc-950 md:w-1/2 w-15/16 h-full flex flex-col gap-1 md:aspect-square"}>
              <div className={"flex justify-between text-amber-50 font-[Roboto] font-normal text-xs"}>
                <span>{publication.username}</span>
                <span>{publication.creationDate.split("T")[0]}</span>
              </div>
              <Description description={publication.description} />
              <div className={"flex flex-row gap-2 pb-2 justify-end"}>
                <CommentButton />
                <span className={"text-amber-50"}>{publication.comments.length}</span>
                <ReactionButton onClick={handleReaction} reacted={reacted} />
                <span className={"text-amber-50"}>{publication.reactions.length}</span>
              </div>
              <form className={"w-full flex gap-2 pb-2"} onSubmit={handleCommentButton}>
                <input
                  type="text"
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  placeholder={"What do you think about this post ?"}
                  className={"w-full p-2 pl-4 text-amber-50 border-amber-50 border-0 border-b-1 focus:border-0"}
                />
                <button type="submit">
                  <PaperAirplaneIcon className={"w-6 cursor-pointer"} color={"white"} />
                </button>
              </form>

              {inputError && <span className="text-red-500 text-xs h-10">{inputError}</span>}
              <CommentsThread comments={publication.comments}></CommentsThread>
            </div>
          </div>
        </div>
      </>
    )
  );
}

export { PublicationInteraction };
