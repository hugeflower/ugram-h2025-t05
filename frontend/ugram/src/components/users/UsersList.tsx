import { UserSchema } from "@/api/schemas/users/userSchema.ts";
import { List } from "@material-tailwind/react";
import { UserCard } from "@/components/users/UserCard.tsx";

interface Props {
  users: UserSchema[];
}

function UsersList(props: Props) {
  return (
    <>
      {props.users.map((user: UserSchema, i: number) => (
        <div key={i}>
          <List>
            <UserCard user={user} />
          </List>
        </div>
      ))}
    </>
  );
}

export { UsersList };
