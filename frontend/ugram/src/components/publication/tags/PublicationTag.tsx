import { TagSchema } from "@/api/schemas/publications/tagSchema.ts";
import { useNavigate } from "react-router";

interface Props {
  tag: TagSchema;
}

function PublicationTag(props: Props) {
  const navigate = useNavigate();
  return (
    <>
      <span className={"tagStyle cursor-pointer"} onClick={() => navigate(`/?tag=${props.tag.name}`)}>
        #{props.tag.name}
      </span>
    </>
  );
}

export { PublicationTag };
