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
  };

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
                "flex flex-col items-center lg:items-baseline pt-6 lg:pl-6 lg:pt-0 text-amber-50"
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
                      <PublicationsGallery />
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
