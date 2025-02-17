import { IconButton, Menu, MenuHandler, MenuItem, MenuList, Typography } from "@material-tailwind/react";
import { UModal } from "@/components/system/modal/UModal.tsx";
import { PublicationDeleteConfirmation } from "@/components/publication/PublicationDeleteConfirmation.tsx";
import { PublicationSchema, UpdatePublicationInput } from "@/api/schemas/publications/publicationSchema.ts";
import { UpdatePublicationForm } from "@/components/publication/UpdatePublicationForm.tsx";
import { EllipsisHorizontalIcon, PencilIcon, TrashIcon } from "@heroicons/react/16/solid";

interface Props {
  publication: PublicationSchema;
}

function PublicationOptionsMenu({ publication }: Props) {
  function defaultValues() {
    return publication
      ? {
          description: publication.description,
          tags: publication.tags,
          mentions: publication.mentions,
        }
      : ({} as UpdatePublicationInput);
  }
  return (
    <>
      <Menu>
        <MenuHandler className="rounded-full bg-transparent">
          <IconButton>
            <EllipsisHorizontalIcon className="size-6" />
          </IconButton>
        </MenuHandler>
        <MenuList className="bg-black">
          <UModal
            icon={
              <MenuItem className="text-amber-50 flex justify-between">
                <Typography>Edit</Typography>
                <PencilIcon className="size-6" />
              </MenuItem>
            }
            title="Update your publication"
          >
            <UpdatePublicationForm defaultValues={defaultValues()} publicationId={publication.id} />
          </UModal>
          <UModal
            icon={
              <MenuItem className="text-amber-50 flex justify-between">
                <Typography>Delete</Typography>
                <TrashIcon className="size-6" />
              </MenuItem>
            }
            title="Are you sure you want to delete this publication?"
          >
            <PublicationDeleteConfirmation publicationId={publication.id} />
          </UModal>
        </MenuList>
      </Menu>
    </>
  );
}

export { PublicationOptionsMenu };
