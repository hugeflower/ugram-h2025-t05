import { MentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import {Username} from "@/components/profile/Username.tsx";

interface Props {
  mention: MentionSchema;
}

function PublicationMention(props: Props) {
  return (
    <>
      <span className={"text-blue-900 font-normal mr-2 h-fit"}>
        <Username
          userName={props.mention.username}
          userId={props.mention.mentionnedUserId}
        />
      </span>
    </>
  );
}

export { PublicationMention };
