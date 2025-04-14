import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { CreateCommentContentSchema, CreateCommentInput } from "@/api/schemas/publications/commentSchema.ts";
import { useCreatePublicationComment } from "@/hooks/publications/UseCreatePublicationComment.tsx";
import { useState } from "react";
import ReactGA from "react-ga4";

interface Props {
  publicationId: string;
}

function CommentInputForm(props: Props) {
  const { mutate: mutateComment } = useCreatePublicationComment();
  const [commentInput, setCommentInput] = useState("");
  const [inputError, setInputError] = useState("");

  function handleCommentButton(e: React.FormEvent<HTMLFormElement>) {
    ReactGA.event({
      category: "Comment",
      action: "Clicked to send comment",
    });
    e.preventDefault();
    if (props.publicationId) {
      const body: CreateCommentInput = {
        publicationId: props.publicationId,
        content: commentInput,
      };

      const validation = CreateCommentContentSchema.safeParse(commentInput);
      if (!validation.success) {
        setInputError(validation.error.issues[0].message);
      } else {
        mutateComment(body);
        setInputError("");
        setCommentInput("");
      }
    }
  }

  return (
    <>
      <form className={"w-full flex gap-2 pb-2"} onSubmit={handleCommentButton}>
        <input
          type="text"
          value={commentInput}
          onChange={(e) => setCommentInput(e.target.value)}
          placeholder={"What do you think about this post ?"}
          className={"w-full p-2 pl-4 text-amber-50 border-amber-50 border-0 border-b-1 focus:border-0"}
        />
        <button type="submit">
          <PaperAirplaneIcon className={"w-6 cursor-pointer"} color={"white"} />
        </button>
      </form>
      {inputError && <span className="text-red-500 text-xs h-10">{inputError}</span>}
    </>
  );
}

export { CommentInputForm };
