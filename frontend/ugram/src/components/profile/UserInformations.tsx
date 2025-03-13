import {
  AtSymbolIcon,
  CalendarIcon,
  PencilSquareIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import { UpdateUserInput, UserSchema } from "@/api/schemas/users/userSchema.ts";
import { UModal } from "@/components/system/modal/UModal.tsx";
import { UpdateUserForm } from "@/components/profile/UpdateUserForm.tsx";
import { useUser } from "@/contexts/UserContext.tsx";
import { UButton } from "@/components/system/UButton.tsx";
import { useLogoutUser } from "@/hooks/users/UseLogoutUser.tsx";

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
  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    console.log("user clicked");
    mutate();
  }

  return (
    <div className={"flex-col"}>
      {user.id === useUser().userId && (
        <UModal
          icon={
            <PencilSquareIcon className="userInformationIcons cursor-pointer" />
          }
          title={"Profile information"}
        >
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
        <li>
          <UButton
            text={"Delete account"}
            size={"md"}
            className="mt-10 bg-transparent text-red-500 border-solid border-2 border-red-500 hover:bg-red-500 hover:text-white"
          />
          <span className={"userInformation"}>
            <button onClick={handleClick}>{"Place holder logout"}</button>
          </span>
        </li>
      </ul>
    </div>
  );
}

export { UserInformations };
