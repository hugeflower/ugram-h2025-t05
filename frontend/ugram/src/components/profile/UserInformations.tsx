import { AtSymbolIcon, CalendarIcon, PencilSquareIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { UpdateUserInput, UserSchema } from "@/api/schemas/users/userSchema.ts";
import { UModal } from "@/components/system/modal/UModal.tsx";
import { UpdateUserForm } from "@/components/profile/UpdateUserForm.tsx";
import { useUser } from "@/contexts/UserContext.tsx";
import { UButton } from "@/components/system/UButton.tsx";
import { useLogoutUser } from "@/hooks/users/UseLogoutUser.tsx";
import { useDeletePublicationsByUser } from "@/hooks/publications/UseDeletePublicationsByUser.tsx";
import {useDeleteUser} from "@/hooks/users/useDeleteUser.tsx";

interface Props {
  user: UserSchema;
}

function UserInformations({ user }: Props) {
  function defaultValues() {
    return user
      ? {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          phoneNumber: user.phoneNumber,
        }
      : ({} as UpdateUserInput);
  }

  const { mutate } = useLogoutUser();
  const { mutateAsync: deletePublications } = useDeletePublicationsByUser();
  const { mutateAsync: deleteUser } = useDeleteUser();
  function handleLogout() {
    mutate();
  }

  async function deleteAccount() {
    try {
      await deletePublications();
      await deleteUser();
    } catch (e) {
      console.error("Failed to delete account:", e);
    }
  }

  return (
    <div className={"flex-col"}>
      {user.id === useUser().userId && (
        <UModal icon={<PencilSquareIcon className="userInformationIcons cursor-pointer" />} title={"Profile information"}>
          <UpdateUserForm defaultValues={defaultValues()} />
        </UModal>
      )}
      <ul>
        <li>
          <span className={"userInformation"}>
            <AtSymbolIcon className="userInformationIcons" />
            {user.email}
          </span>
        </li>
        <li>
          <span className={"userInformation"}>
            <PhoneIcon className="userInformationIcons" />
            {user.phoneNumber}
          </span>
        </li>
        <li>
          <span className={"userInformation"}>
            <CalendarIcon className="userInformationIcons" />
            {user.registrationDate.split("T")[0]}
          </span>
        </li>

        {user.id === useUser().userId && (
          <li>
            <div className={"flex gap-5"}>
              <UButton text={"Disconnect"} size={"md"} onClick={handleLogout} className="mt-10" />
              <UButton
                text={"Delete account"}
                size={"md"}
                className="mt-10 bg-transparent text-red-500 border-solid hover:text-white"
                onClick={deleteAccount}
              />
            </div>
          </li>
        )}
      </ul>
    </div>
  );
}

export { UserInformations };
