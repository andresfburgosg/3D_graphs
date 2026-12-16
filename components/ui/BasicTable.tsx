import {
  ColumnDef,
  RowData,
  Table,
  TableFeatures,
  TableOptions,
  useTable,
  ValidateFeatureSlots,
} from "@tanstack/react-table";
import { useEffect } from "react";

interface TableProps<TFeatures extends TableFeatures, TData extends RowData> {
  data: TData[];
  columns: ColumnDef<TFeatures, TData, unknown>[];
  features: TFeatures & ValidateFeatureSlots<TFeatures>;
  onTableReady?: (table: Table<TFeatures, TData>) => void;
}

export default function BasicTable<
  TFeatures extends TableFeatures,
  TData extends RowData,
>({ data, columns, features, onTableReady }: TableProps<TFeatures, TData>) {
  const options = {
    data,
    columns,
    features,
  } as unknown as TableOptions<TFeatures, TData>;
  const table = useTable(options);

  useEffect(() => {
    if (onTableReady) {
      onTableReady(table as unknown as Table<TFeatures, TData>);
    }
  }, [onTableReady, table]);
  return (
    <table className="min-w-full">
      <thead className="border-b border-gray-100 dark:border-white/5">
        <tr>
          {table.getHeaderGroups().map((headerGroup) =>
            headerGroup.headers.map((header) => (
              <th
                key={header.id}
                className="px-5 py-3 text-start text-theme-xs font-medium whitespace-nowrap text-gray-500 dark:text-gray-400"
              >
                <table.FlexRender header={header} />
              </th>
            )),
          )}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100 dark:divide-white/5">
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getAllCells().map((cell) => (
              <td
                key={cell.id}
                className="px-5 py-4 text-start whitespace-nowrap sm:px-6"
              >
                <table.FlexRender cell={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
