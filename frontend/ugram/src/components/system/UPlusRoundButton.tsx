import { IconButton } from "@material-tailwind/react";
import { PlusIcon } from "@heroicons/react/24/outline";

function UPlusRoundButton() {
  return (
    <>
      <IconButton size="lg" className="rounded-full bg-linear-to-r/srgb from-violet-600 to-blue-900">
        <PlusIcon className="h-7 w-7 transition-transform group-hover:rotate-90" />
      </IconButton>
    </>
  );
}

export { UPlusRoundButton };
