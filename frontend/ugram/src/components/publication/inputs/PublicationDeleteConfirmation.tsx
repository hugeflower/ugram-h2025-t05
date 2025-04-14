import { UButton } from "@/components/system/UButton.tsx";
import { useModal } from "@/contexts/ModalContext.tsx";
import { useDeletePublication } from "@/hooks/publications/UseDeletePublication.tsx";
import ReactGA from "react-ga4";

interface Props {
  publicationId: string;
}

function PublicationDeleteConfirmation(props: Props) {
  const { closeModal } = useModal();
  const { mutate } = useDeletePublication();

  const deletePublication = () => {
    ReactGA.event({
      category: "Publication",
      action: "Clicked on delete publication",
    });
    mutate(props.publicationId);
    closeModal();
  };

  return (
    <>
      <div className={"flex justify-end gap-3 p-3 mt-6"}>
        <UButton
          text={"Cancel"}
          size={"sm"}
          className=" bg-gray-800 text-white border-solid border-2 border-gray-800 hover:bg-gray-800 hover:text-white"
          onClick={closeModal}
        />
        <UButton
          text={"Delete"}
          size={"sm"}
          className="bg-transparent text-red-500 border-solid border-2 border-red-500 hover:bg-red-500 hover:text-white"
          onClick={deletePublication}
        />
      </div>
    </>
  );
}

export { PublicationDeleteConfirmation };
