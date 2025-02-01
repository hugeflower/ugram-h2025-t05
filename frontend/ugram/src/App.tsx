import { useState } from "react";
import { Button } from "@material-tailwind/react";
import { UButton } from "./components/system/UButton.tsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Button
        className={"bg-red-700"}
        onClick={() => setCount((count) => count + 1)}
      >
        count is {count}
      </Button>
      <UButton text={"Hello World"} size={"lg"} />
      <p className={"bg-green-600 text-amber-300"}>Ceci est un paragraphe</p>
    </>
  );
}

export default App;
