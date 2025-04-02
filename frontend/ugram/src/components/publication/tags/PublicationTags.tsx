import { TagSchema } from "@/api/schemas/publications/tagSchema.ts";
import { PublicationTag } from "@/components/publication/tags/PublicationTag.tsx";

interface Props {
  tags: TagSchema[];
}

function PublicationTags(props: Props) {
  return props.tags.map((_tag: TagSchema, i: number) => <PublicationTag key={i} tag={_tag} />);
}

export { PublicationTags };
