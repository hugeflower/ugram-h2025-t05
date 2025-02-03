import { Link } from "react-router";
import { SpeedDialAction } from "@material-tailwind/react";
import { ReactElement } from "react";

interface Props {
  name: string;
  route: string;
  icon: ReactElement;
}
function NavIcon(props: Props) {
  return (
    <SpeedDialAction>
      <Link className="h-5 w-5" to={props.route}>
        {props.icon}
      </Link>
    </SpeedDialAction>
  );
}

export { NavIcon };
