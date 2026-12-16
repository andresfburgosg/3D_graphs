import { TextInputProps } from "@/types/ui";

const SearchTextInput: React.FC<TextInputProps> = ({ className, ...props }) => {
  return (
    <div className="w-full sm:w-64 md:w-72">
      <div className="relative flex items-center">
        <span className="pointer-events-none absolute inset-y-0 inset-s-0 flex items-center ps-3.5">
          <svg
            className="size-5 text-gray-500 dark:text-gray-400"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.167 3.333a5.833 5.833 0 100 11.667 5.833 5.833 0 000-11.667zM2 9.167a7.167 7.167 0 1112.584 4.707l3.275 3.275a.667.667 0 11-.943.943l-3.275-3.275A7.167 7.167 0 012 9.167z"
              fill="currentColor"
            ></path>
          </svg>
        </span>
        <input
          type={props.type ?? "text"}
          className={`h-10 w-full rounded-[10px] border border-gray-300 bg-transparent py-2.5 ps-10 pe-4 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 focus:outline-hidden dark:border-gray-700 dark:bg-transparent dark:text-white/90 dark:placeholder:text-gray-500 dark:focus:border-brand-800 ${className}`}
          {...props}
        />
      </div>
    </div>
  );
};

export default SearchTextInput;
