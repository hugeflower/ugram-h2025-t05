import { MentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { PublicationMention } from "@/components/publication/mentions/PublicationMention.tsx";

interface Props {
  mentions: MentionSchema[];
}

function PublicationMentions(props: Props) {
  return props.mentions.map((item: MentionSchema, i: number) => <PublicationMention key={i} mention={item} />);
}

export { PublicationMentions };
