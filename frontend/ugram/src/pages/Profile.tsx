import "@/assets/styles/profile.css";
import { UserSchema } from "@/api/schemas/users/userSchema.ts";
// import {useGetUser} from "@/hooks/users/UseGetUser.tsx";
import { MentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { TagSchema } from "@/api/schemas/publications/tagSchema.ts";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";
import { ProfileHeader } from "@/components/profile/ProfileHeader.tsx";
import { ProfileTabMenu } from "@/components/profile/ProfileTabMenu.tsx";

function Profile() {
  // const { data, isLoading, error } = useGetUser(userId); ### usage example

  //Temporaire
  const user: UserSchema = {
    id: "123",
    userName: "@carsonCoolKid95",
    email: "carsoncool@gmail.com",
    lastName: "Sinclair",
    firstName: "Carson",
    phoneNumber: "1234567890",
    registrationDate: "08-02-2024",
    profilePictureUrl: undefined,
  };

  const mentionTest1: MentionSchema = {
    id: "123",
    username: "@carsonCoolKid95",
    mentionnedUserId: "123",
  };

  const mentionTest2: MentionSchema = {
    id: "124",
    username: "@ananaBakerKid95",
    mentionnedUserId: "124",
  };

  const tagTest1: TagSchema = {
    id: "123",
    name: "#birds",
  };

  const tagTest2: TagSchema = {
    id: "124",
    name: "#sky",
  };

  const tagTest3: TagSchema = {
    id: "125",
    name: "#nature",
  };

  const publicationTest: PublicationSchema = {
    id: "123",
    userId: "123",
    description: "Ceci est une description de publication. Wow!",
    pictureUrl:
      "https://images.pexels.com/photos/30500555/pexels-photo-30500555/free-photo-of-plumage-eclatant-d-un-oiseau-a-taipei-taiwan.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    tags: [tagTest1, tagTest2, tagTest3],
    mentions: [mentionTest1, mentionTest2],
    creationDate: "08-02-2025",
  };

  return (
    <>
      <div className={"mainContainer"}>
        <ProfileHeader user={user} />
        <ProfileTabMenu
          user={user}
          publications={[
            publicationTest,
            publicationTest,
            publicationTest,
            publicationTest,
          ]}
        />
      </div>
    </>
  );
}

export { Profile };
