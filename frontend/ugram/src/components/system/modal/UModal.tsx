import { useState } from "react";
import { Card, CardBody, Dialog } from "@material-tailwind/react";
import { UModalHeader } from "@/components/system/modal/UModalHeader.tsx";
import * as React from "react";
import { ModalContext } from "@/contexts/ModalContext.tsx";

interface Props {
  children?: React.ReactNode;
  icon: React.ReactNode;
  className?: string;
  title?: string;
}

function UModal(props: Props) {
  const [isModalOpen, setModalOpen] = useState(false);

  const switchModal = () => setModalOpen(!isModalOpen);

  return (
    <>
      <ModalContext.Provider value={{ closeModal: switchModal }}>
        <div className={props.className}>
          <span onClick={switchModal}>{props.icon}</span>
          <Dialog size="sm" handler={switchModal} open={isModalOpen} className={"backdrop-blur bg-transparent"}>
            <Card className="mx-auto w-full max-h-[90vh] overflow-hidden">
              <CardBody className="flex flex-col overflow-y-scroll">
                <UModalHeader title={props.title ?? ""} />
                {props.children}
              </CardBody>
            </Card>
          </Dialog>
        </div>
      </ModalContext.Provider>
    </>
  );
}

export { UModal };
