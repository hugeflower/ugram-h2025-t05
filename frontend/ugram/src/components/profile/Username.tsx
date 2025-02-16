interface Props {
  userName: string;
  userId: string;
  color?: string;
}

function Username(props: Props) {
  return (
    <>
      <span
        className={`font-sans text-xs text-${props.color ? props.color : "amber-50"}`}
      >
        @{props.userName}
      </span>
    </>
  );
}

export { Username };
