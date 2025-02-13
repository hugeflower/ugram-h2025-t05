import { useState } from "react";
import {
  Dialog,
  DialogHeader,
  IconButton,
  Typography,
} from "@material-tailwind/react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { PublicationCreationModalContent } from "@/components/publication/PublicationCreationModalContent.tsx";

function PublicationCreationModal() {
  const [isModalOpen, setModalOpen] = useState(false);

  const switchModal = () => setModalOpen(!isModalOpen);

  return (
    <>
      <IconButton
        size="lg"
        className="rounded-full bg-linear-to-r/srgb from-violet-600 to-blue-900"
        onClick={switchModal}
      >
        <PlusIcon className="h-7 w-7 transition-transform group-hover:rotate-45" />
      </IconButton>
      <Dialog handler={switchModal} open={isModalOpen}>
        <DialogHeader className="justify-between">
          <Typography variant="h5">Create new publication</Typography>
          <IconButton
            color="blue-gray"
            size="sm"
            variant="text"
            onClick={switchModal}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </IconButton>
        </DialogHeader>
        <PublicationCreationModalContent closeModal={switchModal} />
      </Dialog>
    </>
  );
}

export { PublicationCreationModal };
