import { ZodString } from "zod";
import {useEffect, useState} from "react";
import { Button, Input } from "@material-tailwind/react";
import { MagnifyingGlassCircleIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { MagnifyingGlassIcon } from "@heroicons/react/16/solid";

interface Props {
  searchResult: string;
  onSearch: (query: string) => void;
  schema: ZodString;
  placeholder?: string;
}

function SearchBar(props: Props) {
  const [inputError, setInputError] = useState("");
  const [searchInput, setSearchInput] = useState("");

  function emitSearchParam(param: string) {
    const result = props.schema.safeParse(param);
    if (result?.success || param == "") {
      props.onSearch(param);
      setInputError("");
    } else {
      props.onSearch("");
      setInputError(result.error.issues[0].message);
    }
  }

  useEffect(() => {
    if (searchInput == "") {
      emitSearchParam(searchInput);
    }
  }, [searchInput]);

  return (
    <div className="p-2 min-w-80 max-w-128">
      <div className="relative w-full min-w-[200px]">
        <form
          className={"w-full flex gap-2 pb-2"}
          onSubmit={(e) => {
            e.preventDefault(); // prevent page reload
            emitSearchParam(searchInput);
          }}
        >
          <input
            onChange={(e) => setSearchInput(e.target.value)}
            type="text"
            defaultValue={props.searchResult}
            placeholder={props.placeholder ?? "Type here..."}
            className={"w-full p-2 pl-4 text-amber-50 border-amber-50 border-0 border-b-1 focus:border-0"}
          />
          <button type="submit">
            <MagnifyingGlassIcon className={"w-6 cursor-pointer"} color={"white"} />
          </button>
        </form>
      </div>
      {inputError && <span className="text-red-500 text-xs h-10">{inputError}</span>}
    </div>
  );
}

export { SearchBar };
