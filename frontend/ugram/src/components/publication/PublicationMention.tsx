import { MentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { Username } from "@/components/profile/Username.tsx";

interface Props {
  mention: MentionSchema;
}

function PublicationMention(props: Props) {
  return (
    <>
      <span className={"font-sans font-medium mr-2 h-fit"}>
        <Username
          userName={props.mention.username}
          userId={props.mention.mentionnedUserId}
          color={"blue-900"}
        />
      </span>
    </>
  );
}

export { PublicationMention };
