import { Input, Typography } from "@material-tailwind/react";
import { UButton } from "@/components/system/UButton.tsx";
import { ChangeEvent } from "react";

interface Props {
  currentValue: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  onClick?: () => void;
  error?: string;
  label?: string;
  placeholder?: string;
}

function InputButton({ currentValue, onChange, onClick, error, name, label, placeholder }: Props) {
  return (
    <>
      {label && (
        <Typography variant="h6" color="blue-gray" className="-mb-3">
          {label}
        </Typography>
      )}
      <div className="relative flex">
        <Input
          name={name}
          size="lg"
          placeholder={placeholder}
          value={currentValue}
          onChange={onChange}
          className="!border !border-gray-300 bg-white text-gray-900 shadow-lg shadow-gray-900/5 ring-4 ring-transparent placeholder:text-gray-500 placeholder:opacity-100 focus:!border-gray-900 focus:!border-t-gray-900 focus:ring-gray-900/10"
          labelProps={{
            className: "hidden",
          }}
        />
        <UButton size="sm" text="Add" disabled={!currentValue} className="!absolute right-1 top-1 rounded" onClick={onClick} />
      </div>
      {error && <span className="text-red-500 m-3">{error}</span>}
    </>
  );
}

export { InputButton };
