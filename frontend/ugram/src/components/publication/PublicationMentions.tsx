import { MentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { PublicationMention } from "@/components/publication/PublicationMention.tsx";

interface Props {
  mentions: Array<MentionSchema>;
}

function PublicationMentions(props: Props) {
  return [...props.mentions].map((_mention: MentionSchema, i: number) => (
    <PublicationMention key={i} mention={_mention} />
  ));
}

export { PublicationMentions };
