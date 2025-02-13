import { useNavigate } from "react-router";
function Logo() {
  const navigate = useNavigate();

  return (
    <div className={"cursor-pointer"} onClick={() => navigate("/")}>
      <h1 className={"logoStyle"}>uGram</h1>
    </div>
  );
}

export { Logo };
