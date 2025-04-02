import { CommentSchema } from "@/api/schemas/publications/commentSchema.ts";

interface Props {
  comment: CommentSchema;
}

function Comment(props: Props) {
  return (
    <>
      <div className={"flex flex-col gap-0.5 text-normal"}>
        <span className={"text-xs text-gray-600"}>by {props.comment.userName}</span>
        <span className={"text-md"}>{props.comment.content}</span>
      </div>
    </>
  );
}

export { Comment };
