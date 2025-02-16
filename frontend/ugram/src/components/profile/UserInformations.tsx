import { AtSymbolIcon, CalendarIcon, PencilSquareIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { UpdateUserInput, UserSchema } from "@/api/schemas/users/userSchema.ts";
import { UModal } from "@/components/system/modal/UModal.tsx";
import { UpdateUserForm } from "@/components/profile/UpdateUserForm.tsx";
import { useUser } from "@/contexts/UserContext.tsx";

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
      </ul>
    </div>
  );
}

export { UserInformations };
