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
    .max(30, "Username cannot exceed 30 characters")
    .optional()
    .refine((value) => {
      return /^[a-z][a-zA-Z0-9._-]+$/.test(<string>value);
    }, "Username can only contain alphanumerical characters (ex.: sebastian.shaw"),
});

const SearchMentionSchema = z
  .string()
  .regex(/^@[a-z][a-zA-Z0-9._-]+$/, "Invalid format (min 3 characters starting with @)")
  .max(30)
  .min(0);

type CreateMentionInput = z.infer<typeof CreateMentionSchema>;
type SearchMentionInput = z.infer<typeof SearchMentionSchema>;

export type { MentionSchema, CreateMentionInput, SearchMentionInput };
export { CreateMentionSchema, SearchMentionSchema };
