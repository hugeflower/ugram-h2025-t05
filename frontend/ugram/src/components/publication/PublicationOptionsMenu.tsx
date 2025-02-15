import { IconButton, Menu, MenuHandler, MenuItem, MenuList, Typography } from "@material-tailwind/react";
import { ThreeDotsIcon } from "@/components/system/Icons/ThreeDotsIcon.tsx";
import { PencilIcon } from "@/components/system/Icons/PencilIcon.tsx";
import { TrashIcon } from "@/components/system/Icons/TrashIcon.tsx";

function PublicationOptionsMenu() {
  return (
    <>
      <Menu>
        <MenuHandler className="rounded-full bg-transparent">
          <IconButton>
            <ThreeDotsIcon />
          </IconButton>
        </MenuHandler>
        <MenuList className="bg-black">
          <MenuItem className="text-amber-50 flex justify-between">
            <Typography>Edit</Typography>
            <PencilIcon />
          </MenuItem>
          <MenuItem className="text-amber-50 flex justify-between">
            <Typography>Delete</Typography>
            <TrashIcon />
          </MenuItem>
        </MenuList>
      </Menu>
    </>
  );
}

export { PublicationOptionsMenu };
