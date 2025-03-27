import { CommentSchema } from "@/api/schemas/publications/commentSchema.ts";
import {PublicationSchema} from "@/api/schemas/publications/publicationSchema.ts";
import {Publication} from "@/components/publication/Publication.tsx";

interface Props {
    comments: CommentSchema[];
}
function CommentsThread(props: Props) {
    return(
    <>
        <div className={"h-full"}>
            {props.comments.map((item: CommentSchema, i: number) => (
                <div key={i}>
                    {item.content}
                </div>
            ))}
        </div>
    </>
    );
}

export { CommentsThread }