import { z } from "zod";

const NotificationSchema = z.object({
  id: z.string(),
  userId: z.string(),
  publicationId: z.string(),
  thumbnailUrl: z.string(),
  fromUser: z.string(),
  type: z.string(),
  creationDateTime: z.string(),
});

type Notification = z.infer<typeof NotificationSchema>;

export type { Notification };
export { NotificationSchema };
