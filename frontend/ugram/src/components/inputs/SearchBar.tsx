import { ZodString } from "zod";
import { useEffect, useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/16/solid";
import { SuggestionSchema } from "@/api/schemas/publications/SuggestionSchema.ts";

interface Props {
  value: string;
  onInput: (query: string) => void;
  onSubmit: (query: string) => void;
  schema: ZodString;
  placeholder?: string;
  suggestions?: SuggestionSchema[] | undefined;
}

function SearchBar(props: Props) {
  const [inputError, setInputError] = useState("");
  const [searchInput, setSearchInput] = useState(props.value ?? "");
  const [debouncedInputValue, setDebouncedInputValue] = useState("");

  const handleInputChange = (content: string) => {
    setSearchInput(content);
  };

  useEffect(() => {
    const delayInputTimeoutId = setTimeout(() => {
      setDebouncedInputValue(searchInput);
    }, 500);
    return () => clearTimeout(delayInputTimeoutId);
  }, [searchInput, 500]);

  useEffect(() => {
    props.onInput(debouncedInputValue);
  }, [debouncedInputValue]);

  function emitSearchParam(param: string) {
    const result = props.schema.safeParse(param);
    if (result?.success || param == "") {
      props.onSubmit(param);
      setInputError("");
    } else {
      props.onSubmit("");
      setInputError(result.error.issues[0].message);
    }
  }

  useEffect(() => {
    if (searchInput == "") {
      emitSearchParam(searchInput);
    }
    props.onInput(searchInput);
  }, [searchInput]);

  useEffect(() => {
    setSearchInput(props.value);
  }, [props.value]);

  useEffect(() => {
    console.log(props.suggestions);
  }, [props.suggestions]);

  return (
    <div className="p-2 min-w-80 max-w-128">
      <div className="relative w-full min-w-[200px]">
        <form
          className={"w-full flex gap-2 pb-2"}
          onSubmit={(e) => {
            e.preventDefault();
            emitSearchParam(searchInput);
          }}
        >
          <input
            onChange={(e) => handleInputChange(e.target.value)}
            type="text"
            value={searchInput}
            placeholder={props.placeholder ?? "Type here..."}
            className={"w-full p-2 pl-4 text-amber-50 border-amber-50 border-0 border-b-1 focus:border-0"}
            list={"suggestion"}
          />

          {props.suggestions && searchInput && (
            <datalist id={"suggestion"}>
              {props.suggestions.map((item: SuggestionSchema, i: number) => (
                <option key={i}>{item.description}</option>
              ))}
            </datalist>
          )}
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
