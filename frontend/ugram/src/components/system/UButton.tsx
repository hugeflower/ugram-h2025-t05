import { Button } from "@material-tailwind/react";
import { FormEvent } from "react";
interface Props {
  text: string;
  size?: "sm" | "md" | "lg";
  onClick?: (() => void) | ((event: FormEvent) => void);
  className?: string;
  disabled?: boolean;
}
function UButton(props: Props) {
  return (
    <>
      <Button size={props.size ? props.size : "md"} disabled={props.disabled} className={props.className} onClick={props.onClick}>
        {props.text}
      </Button>
    </>
  );
}

export { UButton };
