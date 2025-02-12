import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import "@/assets/styles/profile.css";
import { Logo } from "@/components/system/Logo.tsx";
import { Username } from "@/components/profile/Username.tsx";
import { UserInformations } from "@/components/profile/UserInformations.tsx";
import { PublicationsGallery } from "@/components/publication/PublicationsGallery.tsx";
import { DisplayName } from "@/components/profile/DisplayName.tsx";
import { UAvatar } from "@/components/profile/UAvatar.tsx";
import { UserSchema } from "@/api/schemas/users/userSchema.ts";
// import {useGetUser} from "@/hooks/users/UseGetUser.tsx";
import { useState } from "react";
import { MentionSchema } from "@/api/schemas/publications/mentionSchema.ts";
import { TagSchema } from "@/api/schemas/publications/tagSchema.ts";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";

function Profile() {
  // const { data, isLoading, error } = useGetUser(userId); ### usage example

  const [activeTab, setActiveTab] = useState("informations");
  const labels = [
    {
      label: "Informations",
      value: "informations",
    },
    {
      label: "Posts",
      value: "posts",
    },
  ];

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

  //fin temporaire

  return (
    <>
      <div className={"mainContainer"}>
        <section className={"headerSection pb-12 "}>
          <div className={"pt-6 pl-6"}>
            <Logo />
          </div>
          <div
            className={
              "flex flex-col items-center lg:flex-row lg:justify-center pt-20"
            }
          >
            <UAvatar user={user}></UAvatar>
            <div
              className={
                "flex flex-col items-center lg:items-baseline pt-6 lg:pl-6 lg:pt-0"
              }
            >
              <DisplayName
                firstName={user.firstName}
                lastName={user.lastName}
              />
              <Username userName={user.userName} userId={user.id} />
            </div>
          </div>
        </section>
        <section>
          <Tabs value={activeTab}>
            <TabsHeader
              className="rounded-none p-0 font-sans"
              indicatorProps={{
                className:
                  "bg-transparent border-b-3 border-violet-600 shadow-none rounded-none",
              }}
            >
              {labels.map(({ label, value }) => (
                <Tab
                  key={value}
                  value={value}
                  onClick={() => setActiveTab(value)}
                  className={
                    activeTab === value
                      ? "text-amber-50 font-semibold"
                      : "text-gray-600 font-semibold"
                  }
                >
                  {label}
                </Tab>
              ))}
            </TabsHeader>
            <TabsBody>
              {labels.map(({ value }) => (
                <TabPanel key={value} value={value}>
                  {value === "informations" ? (
                    <div className={"pt-4 pl-4"}>
                      <UserInformations user={user} />
                    </div>
                  ) : (
                    <div className={"mt-4 flex flex-col items-center"}>
                      <PublicationsGallery publications={[publicationTest]} />
                    </div>
                  )}
                </TabPanel>
              ))}
            </TabsBody>
          </Tabs>
        </section>
      </div>
    </>
  );
}

export { Profile };
