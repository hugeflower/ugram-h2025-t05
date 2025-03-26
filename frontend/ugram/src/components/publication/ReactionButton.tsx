import { HeartIcon } from "@heroicons/react/24/outline";

interface Props {
  className?: string;
}
function ReactionButton(props: Props) {
  return (
    <>
      <div className={props.className + " cursor-pointer"}>
        <HeartIcon className="size-6" color={"white"} />
      </div>
    </>
  );
}

export { ReactionButton };
