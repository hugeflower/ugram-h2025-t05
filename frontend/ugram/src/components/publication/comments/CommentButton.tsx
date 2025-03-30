import { ChatBubbleOvalLeftEllipsisIcon } from "@heroicons/react/24/outline";

interface Props {
  counter?: number;
  className?: string;
  onClick?: () => void;
}
function CommentButton(props: Props) {
  return (
    <>
      <div onClick={props.onClick} className={props.className}>
        <ChatBubbleOvalLeftEllipsisIcon className="size-6" color={"white"} />
        <span className={"text-amber-50"}>{props.counter}</span>
      </div>
    </>
  );
}

export { CommentButton };
