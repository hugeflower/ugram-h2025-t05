import { Card, Button, Typography } from "@material-tailwind/react";
import { TextInput } from "@/components/inputs/TextInput.tsx";
import { EmailInput } from "@/components/inputs/EmailInput.tsx";
import { PhoneInput } from "@/components/inputs/PhoneInput.tsx";
import { UpdateUserInput, UpdateUserSchema } from "@/api/schemas/users/userSchema.ts";
import { useEffect, useState } from "react";
import { useUpdateUser } from "@/hooks/users/UseUpdateUser.tsx";

interface Props {
  defaultValues?: UpdateUserInput;
}
function UpdateUserForm({ defaultValues }: Props) {
  defaultValues = defaultValues ?? { firstName: "Jojo", lastName: "Chocolat", email: "test@test.com", phoneNumber: "555 555-5556" };
  const [formData, setFormData] = useState(defaultValues);
  const [errors, setErrors] = useState<Partial<Record<keyof UpdateUserInput, string>>>({});
  const { mutate } = useUpdateUser();

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    // Remove the error when specific input changes
    setErrors((currentErrors) => {
      if (currentErrors[event.target.name as keyof UpdateUserInput]) {
        const newErrors = { ...currentErrors };
        delete newErrors[event.target.name as keyof UpdateUserInput]; // Remove the error when input changes
        return newErrors;
      }
      return currentErrors;
    });
  }

  function handleSubmit(event: React.FormEvent) {
    if (validateFields(event)) {
      mutate({ body: formData });
    }
  }

  function validateFields(event: React.FormEvent): boolean {
    event.preventDefault();
    const result = UpdateUserSchema.safeParse(formData);
    if (!result.success) {
      const newErrors: Partial<Record<keyof UpdateUserInput, string>> = {};
      result.error.errors.forEach((error) => {
        if (error.path.length > 0) {
          newErrors[error.path[0] as keyof UpdateUserInput] = error.message;
        }
      });
      setErrors(newErrors);
    }

    return result.success;
  }

  useEffect(() => {}, [formData]);

  return (
    <Card className={"bg-gray-200 w-2/5 m-auto"} shadow={true}>
      <Typography variant="h4" color="blue-gray" className={"pl-6 pt-6"}>
        Profile information
      </Typography>
      <form className=" items-center mt-8 mb-2 max-w-screen-lg w-full pl-12">
        <div className="mb-1 flex flex-col gap-4 w-3/4">
          <TextInput value={formData.firstName} name="firstName" label="First Name" placeholder="Carl" onChange={handleChange} error={errors.firstName} />
          <TextInput value={formData.lastName} name="lastName" label="lastName" placeholder="Sanford" onChange={handleChange} error={errors.lastName} />
          <EmailInput value={formData.email} name="email" label="Email" onChange={handleChange} error={errors.email} />
          <PhoneInput value={formData.phoneNumber} name="phoneNumber" label="Phone" onChange={handleChange} error={errors.phoneNumber} />
        </div>
        <div className={"flex justify-end gap-3 p-3"}>
          <Button className="mt-6 bg-transparent text-red-500 border-solid border-2 border-red-500 hover:bg-red-500 hover:text-white">Cancel</Button>
          <Button
            onClick={handleSubmit}
            disabled={Object.keys(errors).length > 0}
            className="mt-6 bg-transparent text-gray-800 border-solid border-2 border-gray-800 hover:bg-gray-800 hover:text-white"
          >
            Update
          </Button>
        </div>
      </form>
    </Card>
  );
}

export { UpdateUserForm };
