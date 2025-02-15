import { useState } from "react";
import { Card, CardBody, Dialog } from "@material-tailwind/react";
import { UModalHeader } from "@/components/UModal/UModalHeader.tsx";
import * as React from "react";

interface Props {
  children?: React.ReactNode;
  icon: React.ReactNode;
  className?: string;
}

function UModalOpener(props: Props) {
  const [isModalOpen, setModalOpen] = useState(false);

  const switchModal = () => setModalOpen(!isModalOpen);

  return (
    <>
      <div className={props.className}>
        <span onClick={switchModal}>{props.icon}</span>
        <Dialog size="sm" handler={switchModal} open={isModalOpen}>
          <Card className="mx-auto w-full">
            <CardBody className="flex flex-col">
              <UModalHeader closeModal={switchModal} title="Create new publication" />
              {props.children}
            </CardBody>
          </Card>
        </Dialog>
      </div>
    </>
  );
}

export { UModalOpener };
