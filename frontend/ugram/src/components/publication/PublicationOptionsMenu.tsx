import { IconButton, Menu, MenuHandler, MenuItem, MenuList, Typography } from "@material-tailwind/react";
import { ThreeDotsIcon } from "@/components/system/Icons/ThreeDotsIcon.tsx";
import { PencilIcon } from "@/components/system/Icons/PencilIcon.tsx";
import { TrashIcon } from "@/components/system/Icons/TrashIcon.tsx";
import { UModal } from "@/components/system/modal/UModal.tsx";
import { PublicationDeleteConfirmation } from "@/components/publication/PublicationDeleteConfirmation.tsx";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { UpdatePublicationForm } from "@/components/publication/UpdatePublicationForm.tsx";

interface Props {
  publication: PublicationSchema;
}

function PublicationOptionsMenu(props: Props) {
  return (
    <>
      <Menu>
        <MenuHandler className="rounded-full bg-transparent">
          <IconButton>
            <ThreeDotsIcon color="white" />
          </IconButton>
        </MenuHandler>
        <MenuList className="bg-black">
          <UModal
            icon={
              <MenuItem className="text-amber-50 flex justify-between">
                <Typography>Edit</Typography>
                <PencilIcon />
              </MenuItem>
            }
            title="Update your publication"
          >
            <UpdatePublicationForm publication={props.publication} />
          </UModal>
          <UModal
            icon={
              <MenuItem className="text-amber-50 flex justify-between">
                <Typography>Delete</Typography>
                <TrashIcon />
              </MenuItem>
            }
            title="Are you sure you want to delete this publication?"
          >
            <PublicationDeleteConfirmation publicationId={props.publication.id} />
          </UModal>
        </MenuList>
      </Menu>
    </>
  );
}

export { PublicationOptionsMenu };
