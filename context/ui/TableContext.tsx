"use client";

import { ReactTable, RowData, TableFeatures } from "@tanstack/react-table";
import {
  createContext,
  type PropsWithChildren,
  SetStateAction,
  useContext,
  useMemo,
  useState,
} from "react";

type TableContextValue = {
  table: ReactTable<TableFeatures, RowData> | null;
  setTable: React.Dispatch<
    SetStateAction<ReactTable<TableFeatures, RowData> | null>
  >;
};

const TableContext = createContext<TableContextValue | null>(null);

export function BasicTableContextProvider({ children }: PropsWithChildren) {
  const [table, setTable] = useState<ReactTable<TableFeatures, RowData> | null>(
    null,
  );

  const providerValue = useMemo(() => ({ table, setTable }), [table, setTable]);

  return (
    <TableContext.Provider value={providerValue}>
      {children}
    </TableContext.Provider>
  );
}

export function useBasicTableContext(): TableContextValue {
  const context = useContext(TableContext);
  if (context === null) {
    throw new Error(
      "useBasicTableContext must be used within BasicTableContextProvider",
    );
  }

  return context;
}
