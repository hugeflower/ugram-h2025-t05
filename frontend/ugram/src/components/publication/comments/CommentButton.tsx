import { ChatBubbleOvalLeftEllipsisIcon } from "@heroicons/react/24/outline";

interface Props {
  className?: string;
  onClick?: () => void;
}
function CommentButton(props: Props) {
  return (
    <>
      <div onClick={props.onClick} className={props.className + " cursor-pointer"}>
        <ChatBubbleOvalLeftEllipsisIcon className="size-6" color={"white"} />
      </div>
    </>
  );
}

export { CommentButton };
