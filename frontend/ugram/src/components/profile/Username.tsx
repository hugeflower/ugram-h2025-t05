import { useNavigate } from "react-router";

interface Props {
  userName: string;
  userId: string;
  color?: "blue-900" | "amber-50";
}

function Username(props: Props) {
  const navigate = useNavigate();

  return (
    <>
      <span
        onClick={() => navigate(`/profile?id=${props.userId}`)}
        className={`font-sans text-xs cursor-pointer text-${props.color ? props.color : "amber-50"}`}
      >
        @{props.userName}
      </span>
    </>
  );
}

export { Username };
