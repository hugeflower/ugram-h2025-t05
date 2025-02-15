import { DialogHeader, IconButton, Typography } from "@material-tailwind/react";
import { useModal } from "@/contexts/ModalContext.tsx";

interface Props {
  title: string;
}

function UModalHeader(props: Props) {
  const { closeModal } = useModal();
  return (
    <>
      <DialogHeader className="justify-between">
        <Typography variant="h5">{props.title}</Typography>
        <IconButton color="blue-gray" size="sm" variant="text" onClick={closeModal}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </IconButton>
      </DialogHeader>
    </>
  );
}

export { UModalHeader };
