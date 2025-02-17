import { Input, Typography } from "@material-tailwind/react";

interface Props {
  label?: string;
  placeholder?: string;
  name?: string;
  value?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  fullWidth?: boolean;
}
function TextInput({ label, placeholder, name, value, onChange, error, fullWidth }: Props) {
  return (
    <>
      {label && (
        <Typography variant="h6" color="blue-gray" className="-mb-3">
          {label}
        </Typography>
      )}
      <div className={fullWidth ? "w-full" : ""}>
        <Input
          name={name}
          value={value}
          size="lg"
          placeholder={placeholder ?? ""}
          onChange={onChange}
          className="!border !border-gray-300 bg-white text-gray-900 shadow-lg shadow-gray-900/5 ring-4 ring-transparent placeholder:text-gray-500 placeholder:opacity-100 focus:!border-gray-900 focus:!border-t-gray-900 focus:ring-gray-900/10"
          labelProps={{
            className: "hidden",
          }}
        />
        {error && <span className="text-red-500">{error}</span>}
      </div>
    </>
  );
}

export { TextInput };
