import { IconButton } from "@material-tailwind/react";
import { BellAlertIcon } from "@heroicons/react/24/solid";

interface Props {
  count: number;
}

function NotificationCounter({ count }: Props) {
  return (
    <>
      <IconButton size="lg" className="rounded-full bg-linear-to-r/srgb from-violet-600 to-blue-900">
        <BellAlertIcon className=" h-10 w-10" />
        <div className={"absolute inset-0 flex items-center justify-center text-md text-slate-900"}>{count > 9 ? <div>9+</div> : <div>{count}</div>}</div>
      </IconButton>
    </>
  );
}

export { NotificationCounter };
