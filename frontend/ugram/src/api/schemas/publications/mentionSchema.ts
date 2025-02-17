import { z } from "zod";

type MentionSchema = {
  id: string;
  mentionedUserId: string;
  username: string;
};

const CreateMentionSchema = z.object({
  mentionedUserId: z.string(),
  username: z
    .string()
    .refine((value) => {
      return value.length < 30;
    }, "Username cannot exceed 30 characters")
    .refine((value) => {
      return value !== "" || !/^[a-z0-9]+\.[a-z0-9]+$/.test(value);
    }, "Username can only contain alphanumerical characters"),
});

type CreateMentionInput = z.infer<typeof CreateMentionSchema>;

export type { MentionSchema, CreateMentionInput };
export { CreateMentionSchema };
