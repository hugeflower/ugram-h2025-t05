import { HeartIcon as OutlineHeartIcon } from "@heroicons/react/24/outline";
import { HeartIcon as SolidHeartIcon } from "@heroicons/react/24/solid";

interface Props {
  counter?: number;
  onClick?: (event: React.MouseEvent) => void;
  className?: string;
  reacted: boolean;
}
function ReactionButton(props: Props) {
  return (
    <>
      <div className={props.className + " cursor-pointer"} onClick={props.onClick}>
        {!props.reacted && <OutlineHeartIcon className="size-6" color="white" />}
        {props.reacted && <SolidHeartIcon className="size-6" color="cyan" />}
        <span className={"text-amber-50"}>{props.counter}</span>
      </div>
    </>
  );
}

export { ReactionButton };
