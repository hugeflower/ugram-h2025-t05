import { TagSchema } from "@/api/schemas/publications/tagSchema.ts";

interface Props {
  tag: TagSchema;
}

function PublicationTag(props: Props) {
  return (
    <>
      <span className={"tagStyle"}>#{props.tag.name}</span>
    </>
  );
}

export { PublicationTag };
