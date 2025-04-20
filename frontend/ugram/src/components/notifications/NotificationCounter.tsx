import { SpeedDialAction } from "@material-tailwind/react";
import { BellAlertIcon } from "@heroicons/react/24/solid";

interface Props {
  count: number;
}

function NotificationCounter({ count }: Props) {
  return (
    <>
      <SpeedDialAction className="p-0 m-0 rounded-full bg-linear-to-r/srgb from-violet-600 to-blue-900 hover:scale-100 transition-none focus:scale-100 transition-none">
        <BellAlertIcon className=" h-5 w-5" color="white" />
        {count > 0 && (
          <span className="absolute bg-cyan-600 text-amber-50 text-xs font-bold rounded-full py-0.5 px-2 -top-1 -left-2">
            {count > 9 ? <div>9+</div> : <div>{count}</div>}
          </span>
        )}
      </SpeedDialAction>
    </>
  );
}

export { NotificationCounter };
