import {
  Tab,
  TabPanel,
  Tabs,
  TabsBody,
  TabsHeader,
} from "@material-tailwind/react";
import { UserInformations } from "@/components/profile/UserInformations.tsx";
import { PublicationsGallery } from "@/components/publication/PublicationsGallery.tsx";
import { useState } from "react";
import { UserSchema } from "@/api/schemas/users/userSchema.ts";
import { PublicationSchema } from "@/api/schemas/publications/publicationSchema.ts";

interface Props {
  user: UserSchema;
  publications: PublicationSchema[];
}
function ProfileTabMenu(props: Props) {
  const [activeTab, setActiveTab] = useState("posts");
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

  return (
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
                  <UserInformations user={props.user} />
                </div>
              ) : (
                <div className={"mt-4"}>
                  <PublicationsGallery
                    publications={props.publications ?? []}
                  />
                </div>
              )}
            </TabPanel>
          ))}
        </TabsBody>
      </Tabs>
    </section>
  );
}

export { ProfileTabMenu };
