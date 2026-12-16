import { getQueryClient } from "@/app/getQueryClient";
import TopologyTable from "@/components/features/topology/TopologyTable";
import GraphContainer from "@/components/ui/GraphContainer";
import { BasicTableContextProvider } from "@/context/ui/TableContext";
import { topologyQueryOptions } from "@/helpers/topology.query";
import { audienceTopologyTableProps } from "@/lib/constants";
import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";

export default async function TablesPage() {
  const queryClient = getQueryClient();

  await Promise.all([queryClient.query(topologyQueryOptions({})).catch(noop)]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <BasicTableContextProvider>
        <GraphContainer
          graphKey={audienceTopologyTableProps.graphKey}
          title={audienceTopologyTableProps.title}
          description={audienceTopologyTableProps.description}
        >
          <TopologyTable graphKey={audienceTopologyTableProps.graphKey} />
        </GraphContainer>
      </BasicTableContextProvider>
    </HydrationBoundary>
  );
}
