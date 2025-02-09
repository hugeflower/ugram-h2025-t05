import { TagSchema } from "@/api/schemas/publications/tagSchema.ts";
import { PublicationTag } from "@/components/publication/PublicationTag.tsx";

interface Props {
  tags: Array<TagSchema>;
}

function PublicationTags(props: Props) {
  return [...props.tags].map((_tag: TagSchema, i: number) => (
    <PublicationTag key={i} tag={_tag} />
  ));
}

export { PublicationTags };
