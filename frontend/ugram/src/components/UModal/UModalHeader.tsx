import { DialogHeader, IconButton, Typography } from "@material-tailwind/react";

interface Props {
  closeModal: () => void;
  title: string;
}

function UModalHeader(props: Props) {
  return (
    <>
      <DialogHeader className="justify-between">
        <Typography variant="h5">{props.title}</Typography>
        <IconButton color="blue-gray" size="sm" variant="text" onClick={props.closeModal}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </IconButton>
      </DialogHeader>
    </>
  );
}

export { UModalHeader };
