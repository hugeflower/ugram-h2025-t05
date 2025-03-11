import { z, ZodString } from "zod";
import { useState } from "react";

interface Props {
  searchResult: string;
  onSearch: (query: string) => void;
  validation: RegExp;
  maxLength?: number;
  placeholder?: string;
  errorMessage?: string;
}

function SearchBar(props: Props) {
  const validationSchema: ZodString = z
    .string()
    .regex(props.validation, props.errorMessage)
    .max(props.maxLength ?? 30);
  const [inputError, setInputError] = useState("");

  function emitSearchParam(param: string) {
    const result = validationSchema.safeParse(param);
    if (result.success || param == "") {
      props.onSearch(param);
      setInputError("");
    } else {
      props.onSearch("");
      setInputError(result.error.issues[0].message);
    }
  }

  return (
    <div className="p-2 min-w-80 max-w-128">
      <div className="relative w-full min-w-[200px]">
        <div className="absolute grid w-5 h-5 top-2/4 right-3 -translate-y-2/4 place-items-center text-amber-50">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            aria-hidden="true"
            className="w-5 h-5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"></path>
          </svg>
        </div>
        <input
          className="peer h-full w-full rounded-[7px] border border-amber-50 border-t-transparent bg-transparent px-3 py-2.5 !pr-9 font-sans text-sm font-normal text-amber-50 outline outline-0 transition-all placeholder-shown:border placeholder-shown:border-amber-50 placeholder-shown:border-t-amber-50 focus:border-2 focus:border-amber-50 focus:border-t-transparent focus:outline-0 disabled:border-0 disabled:bg-amber-50"
          placeholder={props.placeholder ?? "Type here..."}
          defaultValue={props.searchResult}
          onChange={(e) => emitSearchParam(e.target.value)}
        />
        <label className="before:content[' '] after:content[' '] pointer-events-none absolute left-0 -top-1.5 flex h-full w-full select-none !overflow-visible truncate text-[11px] font-normal leading-tight text-amber-50 transition-all before:pointer-events-none before:mt-[6.5px] before:mr-1 before:box-border before:block before:h-1.5 before:w-2.5 before:rounded-tl-md before:border-t before:border-l before:border-amber-50 before:transition-all after:pointer-events-none after:mt-[6.5px] after:ml-1 after:box-border after:block after:h-1.5 after:w-2.5 after:flex-grow after:rounded-tr-md after:border-t after:border-r after:border-amber-50 after:transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:leading-[3.75] peer-placeholder-shown:text-amber-50 peer-placeholder-shown:before:border-transparent peer-placeholder-shown:after:border-transparent peer-focus:text-[11px] peer-focus:leading-tight peer-focus:text-amber-50 peer-focus:before:border-t-2 peer-focus:before:border-l-2 peer-focus:before:!border-amber-50 peer-focus:after:border-t-2 peer-focus:after:border-r-2 peer-focus:after:!border-amber-50 peer-disabled:text-transparent peer-disabled:before:border-transparent peer-disabled:after:border-transparent peer-disabled:peer-placeholder-shown:text-amber-50">
          Search
        </label>
      </div>
      {inputError && <span className="text-red-500 text-xs h-10">{inputError}</span>}
    </div>
  );
}

export { SearchBar };
