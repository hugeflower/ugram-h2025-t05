import { PublicationMentions } from "@/components/publication/mentions/PublicationMentions.tsx";
import { PublicationTags } from "@/components/publication/tags/PublicationTags.tsx";
import "@/assets/styles/publication.css";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { PublicationOptionsMenu } from "@/components/publication/inputs/PublicationOptionsMenu.tsx";
import { Dialog, DialogBody } from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useUser } from "@/contexts/UserContext.tsx";
import { UButton } from "@/components/system/UButton.tsx";
import { useNavigate } from "react-router";
import { CommentButton } from "@/components/publication/comments/CommentButton.tsx";
import { ReactionButton } from "@/components/publication/inputs/ReactionButton.tsx";
import { useCreatePublicationComment } from "@/hooks/publications/UseCreatePublicationComment.tsx";
import { CreateCommentInput } from "@/api/schemas/publications/commentSchema.ts";
import { useAddPublicationReaction } from "@/hooks/publications/UseAddPublicationReaction.tsx";

interface Props {
  publication: PublicationSchema;
}

function Publication(props: Props) {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(!open);
  const navigate = useNavigate();
  const [reacted, setReacted] = useState(false);
  const { mutate: mutateReaction } = useAddPublicationReaction();
  const { mutate: mutateComment } = useCreatePublicationComment();
  const { userId } = useUser();

  function handleReaction() {
    mutateReaction(props.publication.id);
  }

  useEffect(() => {
    if (props.publication.reactions) {
      const alreadyReacted: boolean = props.publication.reactions.some((reaction) => reaction.userId === userId);
      setReacted(alreadyReacted);
      console.log(alreadyReacted);
    }
  }, [props.publication.reactions, userId]);

  function handleCommentButton() {
    const body: CreateCommentInput = {
      publicationId: props.publication.id,
      content: "J'aime les Ghoules",
    };

    mutateComment(body);
  }

  return (
    <>
      <Dialog open={open} handler={handleOpen}>
        <DialogBody>
          <div>
            <img src={props.publication.pictureUrl} alt={props.publication.description} className={"rounded-3xl w-full h-auto lg:max-h-screen object-cover"} />
          </div>
        </DialogBody>
      </Dialog>
      <UButton text={"Click me!"} onClick={() => navigate(`/publication?id=${props.publication.id}`)} />
      <div>
        <div className={"p-1 h-10"}>
          <div className="float-end">{props.publication.userId === userId && <PublicationOptionsMenu publication={props.publication} />}</div>
        </div>
        <div onClick={handleOpen} className={"aspect-square"}>
          <img src={props.publication.pictureUrl} alt={props.publication.description} className={"rounded-3xl w-full h-full object-cover"} />
        </div>
        <div className={"flex justify-between text-amber-50 font-[Roboto] font-normal text-xs p-1"}>
          <span>{props.publication.username}</span>
          <span>{props.publication.creationDate.split("T")[0]}</span>
        </div>
        <div className={"pl-1 text-amber-50 font-[Roboto] font-normal text-md "}>{props.publication.description}</div>
        <div className={"flex flex-row gap-2 pt-3"}>
          <CommentButton onClick={handleCommentButton} />
          <span>{props.publication.comments.length}</span>
          <ReactionButton onClick={handleReaction} reacted={reacted} />
          <span>{props.publication.reactions.length}</span>
        </div>

        <div className={"pl-1"}>
          <PublicationMentions mentions={props.publication.mentions} />
        </div>
        <div className={"pl-1"}>
          <PublicationTags tags={props.publication.tags} />
        </div>
      </div>
    </>
  );
}

export { Publication };
