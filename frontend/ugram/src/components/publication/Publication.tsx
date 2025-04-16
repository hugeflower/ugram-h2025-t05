import { PublicationMentions } from "@/components/publication/mentions/PublicationMentions.tsx";
import { PublicationTags } from "@/components/publication/tags/PublicationTags.tsx";
import "@/assets/styles/publication.css";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { PublicationOptionsMenu } from "@/components/publication/inputs/PublicationOptionsMenu.tsx";
import { useEffect, useState } from "react";
import { useUser } from "@/contexts/UserContext.tsx";
import { useNavigate } from "react-router";
import { CommentButton } from "@/components/publication/comments/CommentButton.tsx";
import { ReactionButton } from "@/components/publication/inputs/ReactionButton.tsx";
import { useAddPublicationReaction } from "@/hooks/publications/UseAddPublicationReaction.tsx";

interface Props {
  publication: PublicationSchema;
}

function Publication(props: Props) {
  const navigate = useNavigate();
  const [reacted, setReacted] = useState(false);
  const { mutate: mutateReaction } = useAddPublicationReaction();
  const { userId } = useUser();

  function handleReaction() {
    mutateReaction(props.publication.id);
  }

  useEffect(() => {
    if (props.publication.reactions) {
      const alreadyReacted: boolean = props.publication.reactions.some((reaction) => reaction.userId === userId);
      setReacted(alreadyReacted);
    }
  }, [props.publication.reactions, userId]);

  return (
    <>
      <div>
        <div className={"p-1 h-10"}>
          <div className="float-end">{props.publication.userId === userId && <PublicationOptionsMenu publication={props.publication} />}</div>
        </div>
        <div onClick={() => navigate(`/publication?id=${props.publication.id}`)} className={"aspect-square cursor-pointer"}>
          <img src={props.publication.pictureUrl} alt={props.publication.description} className={"rounded-3xl w-full h-full object-cover"} />
        </div>
        <div className={"flex justify-between text-amber-50 font-[Roboto] font-normal text-xs p-1"}>
          <span>{props.publication.username}</span>
          <span>{props.publication.creationDate.split("T")[0]}</span>
        </div>
        <div className={"pl-1 text-amber-50 font-[Roboto] font-normal text-md "}>{props.publication.description}</div>
        <div className={"flex flex-row gap-2 pt-1"}>
          <CommentButton counter={props.publication.comments.length} className={"flex flex-row gap-2"} />
          <ReactionButton onClick={handleReaction} reacted={reacted} />
          <span className={"text-amber-50"}>{props.publication.reactions.length}</span>
        </div>
        <div className={"h-12"}>
          <div className={"pl-1"}>
            <PublicationMentions mentions={props.publication.mentions} />
          </div>
          <div className={"pl-1"}>
            <PublicationTags tags={props.publication.tags} />
          </div>
        </div>
      </div>
    </>
  );
}

export { Publication };
