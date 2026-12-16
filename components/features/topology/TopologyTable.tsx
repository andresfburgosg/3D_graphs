"use client";

import { topologyQueryOptions } from "@/helpers/topology.query";
import useTopologyGraphFilters from "@/hooks/useTopologyGraphFilters";
import { TopologyGraphProps } from "@/types/topology";
import { useQuery } from "@tanstack/react-query";
import ClientPortal from "../common/ClientPortal";
import BasicTable from "@/components/ui/BasicTable";
import {
  audienceTopologyColumns,
  audienceTopologyFeatures,
} from "./TopologyTableColumns";
import { useBasicTableContext } from "@/context/ui/TableContext";
import { ReactTable, RowData, TableFeatures } from "@tanstack/react-table";
import SearchTextInput from "@/components/ui/SearchTextInput";
import GraphLoader from "@/components/ui/GraphLoader";

export default function AudienceTopologyTable({
  graphKey,
}: TopologyGraphProps) {
  const { queryFilter } = useTopologyGraphFilters();
  const { data, isLoading, error, isSuccess } = useQuery(
    topologyQueryOptions(queryFilter),
  );

  const { table, setTable } = useBasicTableContext();

  if (isLoading) return <GraphLoader className="w-full h-full min-h-112.5" />;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <>
      <BasicTable
        data={isSuccess ? data.data : []}
        columns={audienceTopologyColumns}
        features={audienceTopologyFeatures}
        onTableReady={(table) =>
          setTable(table as unknown as ReactTable<TableFeatures, RowData>)
        }
      />
      <ClientPortal selector={`#${graphKey}-controls`}>
        <SearchTextInput
          placeholder="Search..."
          x-model="searchQuery"
          value={table?.state?.globalFilter ?? ""}
          onChange={(event) => {
            table?.setGlobalFilter(event.target.value);
          }}
        />
      </ClientPortal>
    </>
  );
}
