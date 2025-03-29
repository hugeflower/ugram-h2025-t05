import { CommentSchema } from "@/api/schemas/publications/commentSchema.ts";
import { Comment } from "@/components/publication/comments/Comment.tsx";

interface Props {
  comments: CommentSchema[];
}
function CommentsThread(props: Props) {
  return (
    <>
      <div className={"overflow-y-auto no-scrollbar flex flex-col gap-1"}>
        {(props.comments?.slice().reverse() || []).map((comment: CommentSchema, i: number) => (
          <div key={i} className={"text-amber-50"}>
            <Comment author={comment.userName} content={comment.content} />
          </div>
        ))}
      </div>
    </>
  );
}

export { CommentsThread };
