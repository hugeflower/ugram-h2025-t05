interface Props {
  userName: string;
  userId: string;
  color?: "blue-900" | "amber-50";
}

function Username(props: Props) {
  function redirectToProfile() {
    //utilise le router avec le userId pour rediriger vers le profil de l'utilisateur
    console.log("clique sur le username");
    return;
  }

  return (
    <>
      <span
        onClick={redirectToProfile}
        className={
            `font-sans text-xs cursor-pointer text-${props.color ? props.color : "amber-50"}`
        }
      >
        {props.userName}
      </span>
    </>
  );
}

export { Username };
