import { UModal } from "@/components/system/modal/UModal.tsx";
import { PublicationDeleteConfirmation } from "@/components/publication/PublicationDeleteConfirmation.tsx";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { UpdatePublicationForm } from "@/components/publication/UpdatePublicationForm.tsx";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";

interface Props {
  publication: PublicationSchema;
}

function PublicationOptionsMenu(props: Props) {
  return (
    <>
      <div className="flex gap-3 cursor-pointer">
        <UModal icon={<PencilIcon className="size-6 purple" color={"white"} />} title="Update publication">
          <UpdatePublicationForm publication={props.publication} />
        </UModal>
        <UModal icon={<TrashIcon className="size-6" color={"white"} />} title="Are you sure you want to delete this publication?">
          <PublicationDeleteConfirmation publicationId={props.publication.id} />
        </UModal>
      </div>
    </>
  );
}

export { PublicationOptionsMenu };
