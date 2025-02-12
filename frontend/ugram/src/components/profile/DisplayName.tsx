interface Props {
  firstName: string;
  lastName: string;
}

function DisplayName(props: Props) {
  return (
    <>
      <div className={"nameStyle"}>
        {props.firstName} {props.lastName}
      </div>
    </>
  );
}

export { DisplayName };
