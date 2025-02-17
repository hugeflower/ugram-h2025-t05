import { z } from "zod";

type TagSchema = {
  id: string;
  name: string;
};

const CreateTagSchema = z.object({
  name: z.string().refine((value) => {
    return value.length < 20;
  }, "Hashtag cannot exceed 20 characters"),
});

type CreateTagInput = z.infer<typeof CreateTagSchema>;

export type { TagSchema, CreateTagInput };
export { CreateTagSchema };
