import { TableHeaderSortBtnProps } from "@/types/ui";

const TableHeaderSortBtn: React.FC<TableHeaderSortBtnProps> = ({
  columnId,
  columnName,
  sortDirection,
  ...props
}) => {
  console.log("sortDirection from ui component:", sortDirection);
  return (
    <button
      type="button"
      className="group flex w-full items-center justify-between gap-2 text-start focus:outline-hidden"
      aria-label={`Sort by ${columnId}${sortDirection ? ` (${sortDirection})` : ""}`}
      {...props}
    >
      <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
        {columnName}
      </span>
      <span className="flex flex-col gap-0.5" aria-hidden="true">
        <svg
          className={`size-2 transition-colors ${sortDirection === "asc" ? "text-brand-500 dark:text-brand-400" : "text-gray-300 dark:text-gray-700 group-hover:text-gray-400 dark:group-hover:text-gray-500"}`}
          width="8"
          height="5"
          viewBox="0 0 8 5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.41.585a.5.5 0 00-.82 0L1.05 4.213A.5.5 0 001.46 5h5.08a.5.5 0 00.41-.787L4.41.585z"
            fill="currentColor"
          ></path>
        </svg>
        <svg
          className={`size-2 transition-colors ${sortDirection === "desc" ? "text-brand-500 dark:text-brand-400" : "text-gray-300 dark:text-gray-700 group-hover:text-gray-400 dark:group-hover:text-gray-500"}`}
          width="8"
          height="5"
          viewBox="0 0 8 5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.41 4.415a.5.5 0 01-.82 0L1.05.787A.5.5 0 011.46 0h5.08a.5.5 0 01.41.787L4.41 4.415z"
            fill="currentColor"
          ></path>
        </svg>
      </span>
    </button>
  );
};

export default TableHeaderSortBtn;
