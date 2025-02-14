import { useState } from "react";
import { Card, CardBody, Dialog, IconButton } from "@material-tailwind/react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { UModalHeader } from "@/components/UModal/UModalHeader.tsx";
import * as React from "react";

interface Props {
  children?: React.ReactNode;
}

function UModalOpener(props: Props) {
  const [isModalOpen, setModalOpen] = useState(false);

  const switchModal = () => setModalOpen(!isModalOpen);

  return (
    <>
      <IconButton className="rounded-full bg-linear-to-r/srgb from-violet-600 to-blue-900" onClick={switchModal}>
        <PlusIcon className="h-7 w-7 transition-transform group-hover:rotate-45" />
      </IconButton>
      <Dialog size="sm" handler={switchModal} open={isModalOpen} className="bg-transparent">
        <Card className="mx-auto w-full">
          <CardBody className="flex flex-col gap-4">
            <UModalHeader closeModal={switchModal} title="Create new publication" />
            {props.children}
          </CardBody>
        </Card>
      </Dialog>
    </>
  );
}

export { UModalOpener };
