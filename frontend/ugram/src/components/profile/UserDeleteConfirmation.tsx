import { UButton } from "@/components/system/UButton.tsx";
import { useDeleteUser } from "@/hooks/users/useDeleteUser.tsx";
import { useState } from "react";
import { Dialog, DialogBody, DialogFooter, DialogHeader } from "@material-tailwind/react";
import ReactGA from "react-ga4";

function UserDeleteConfirmation() {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(!open);
  const { mutateAsync: deleteUser } = useDeleteUser();

  async function deleteAccount() {
    ReactGA.event({
      category: "User",
      action: "Clicked on delete user",
    });
    try {
      await deleteUser();
    } catch (e) {
      console.error("Failed to delete account:", e);
    }
    handleOpen();
  }

  return (
    <>
      <UButton text={"Delete account"} size={"md"} className="mt-10 bg-transparent text-red-500 border-solid hover:text-white" onClick={handleOpen} />
      <Dialog open={open} handler={handleOpen}>
        <DialogHeader>Deletion confirmation</DialogHeader>
        <DialogBody>Are you sure you want to delete this account? All publications will be deleted.</DialogBody>
        <DialogFooter className={"gap-5"}>
          <UButton
            text={"Cancel"}
            size={"sm"}
            className=" bg-transparent text-gray-900 border-solid border-2 border-gray-900 hover:bg-gray-900 hover:text-white"
            onClick={handleOpen}
          />
          <UButton
            text={"Yes, delete my account!"}
            size={"sm"}
            className="bg-transparent text-red-500 border-solid border-2 border-red-500 hover:bg-red-500 hover:text-white"
            onClick={deleteAccount}
          />
        </DialogFooter>
      </Dialog>
    </>
  );
}

export { UserDeleteConfirmation };
