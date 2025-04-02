import { UModal } from "@/components/system/modal/UModal.tsx";
import { PublicationDeleteConfirmation } from "@/components/publication/inputs/PublicationDeleteConfirmation.tsx";
import { PublicationSchema, UpdatePublicationInput } from "@/api/schemas/publications/publicationSchema.ts";
import { UpdatePublicationForm } from "@/components/publication/inputs/UpdatePublicationForm.tsx";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";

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
      <div className="flex gap-3 cursor-pointer">
        <UModal icon={<PencilIcon className="size-6 purple" color={"white"} />} title="Update publication">
          <UpdatePublicationForm defaultValues={defaultValues()} publicationId={publication.id} />
        </UModal>
        <UModal icon={<TrashIcon className="size-6" color={"white"} />} title="Are you sure you want to delete this publication?">
          <PublicationDeleteConfirmation publicationId={publication.id} />
        </UModal>
      </div>
    </>
  );
}

export { PublicationOptionsMenu };
