import { HeartIcon } from "@heroicons/react/24/outline";

interface Props {
  onClick?: (event: React.MouseEvent) => void;
  className?: string;
  reacted: boolean;
}
function ReactionButton(props: Props) {
  return (
    <>
      <div className={props.className + " cursor-pointer"} onClick={props.onClick}>
        <HeartIcon className="size-6" color={props.reacted ? "red" : "white"} />
      </div>
    </>
  );
}

export { ReactionButton };
