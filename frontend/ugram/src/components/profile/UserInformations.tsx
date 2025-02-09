import {
  AtSymbolIcon,
  CalendarIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import { UserSchema } from "@/api/schemas/users/userSchema.ts";

interface Props {
  user: UserSchema;
}

function UserInformations(props: Props) {
  return (
    <>
      <ul>
        <li>
          <div className={"userInformation"}>
            <AtSymbolIcon className="userInformationIcons" />
            {props.user.email}
          </div>
        </li>
        <li>
          <span className={"userInformation"}>
            <PhoneIcon className="userInformationIcons" />
            {props.user.phoneNumber}
          </span>
        </li>
        <li>
          <span className={"userInformation"}>
            <CalendarIcon className="userInformationIcons" />
            {props.user.registrationDate}
          </span>
        </li>
      </ul>
    </>
  );
}

export { UserInformations };
