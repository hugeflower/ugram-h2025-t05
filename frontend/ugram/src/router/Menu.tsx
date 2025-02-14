import {
  IconButton,
  SpeedDial,
  SpeedDialHandler,
  SpeedDialContent,
} from "@material-tailwind/react";
import {
  Bars3Icon,
  HomeIcon,
  UserCircleIcon,
  AdjustmentsHorizontalIcon,
} from "@heroicons/react/24/outline";
import { NavIcon } from "@/router/NavIcon.tsx";
import { routes } from "@/router/routes.ts";
import { UserGroupIcon } from "@heroicons/react/16/solid";

interface Props {
  className: string;
}

function Menu({ className }: Props) {
  return (
    <div className={className}>
      <SpeedDial>
        <SpeedDialHandler>
          <IconButton
            size="lg"
            className="rounded-full bg-linear-to-r/srgb from-violet-600 to-blue-900"
          >
            <Bars3Icon className="h-7 w-7 transition-transform group-hover:rotate-90" />
          </IconButton>
        </SpeedDialHandler>

        <SpeedDialContent>
          <NavIcon
            name={routes.home.name}
            route={routes.home.path}
            icon={<HomeIcon />}
          />
          <NavIcon
            name={routes.users.name}
            route={routes.users.path}
            icon={<UserGroupIcon />}
          />
          <NavIcon
            name={routes.settings.name}
            route={routes.settings.path}
            icon={<AdjustmentsHorizontalIcon />}
          />
          <NavIcon
            name={routes.profile.name}
            route={routes.profile.path}
            icon={<UserCircleIcon />}
          />
        </SpeedDialContent>
      </SpeedDial>
    </div>
  );
}

export { Menu };
