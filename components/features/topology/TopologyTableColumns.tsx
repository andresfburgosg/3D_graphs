import TableHeaderSortBtn from "@/components/ui/TableHeaderSortBtn";
import { Topology } from "@/domain/entities/Topology";
import {
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  createSortedRowModel,
  globalFilteringFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  tableFeatures,
} from "@tanstack/react-table";

export const audienceTopologyFeatures = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
  },
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
});

const audienceTopologyColumnHelper = createColumnHelper<
  typeof audienceTopologyFeatures,
  Topology
>();

export const audienceTopologyColumns = audienceTopologyColumnHelper.columns([
  audienceTopologyColumnHelper.accessor("timestamp", {
    header: ({ column }) => {
      const sorted = column.getIsSorted();

      return (
        <TableHeaderSortBtn
          columnId="timestamp"
          columnName="Timestamp"
          sortDirection={sorted}
          onClick={column.getToggleSortingHandler()}
        />
      );
    },
  }),
  audienceTopologyColumnHelper.accessor("nodeId", {
    header: ({ column }) => {
      const sorted = column.getIsSorted();

      return (
        <TableHeaderSortBtn
          columnId="nodeId"
          columnName="Node ID"
          sortDirection={sorted}
          onClick={column.getToggleSortingHandler()}
        />
      );
    },
  }),
  audienceTopologyColumnHelper.accessor("metricOne", {
    header: ({ column }) => {
      const sorted = column.getIsSorted();

      return (
        <TableHeaderSortBtn
          columnId="metricOne"
          columnName="Metric One"
          sortDirection={sorted}
          onClick={column.getToggleSortingHandler()}
        />
      );
    },
  }),
  audienceTopologyColumnHelper.accessor("secondId", {
    header: ({ column }) => {
      const sorted = column.getIsSorted();

      return (
        <TableHeaderSortBtn
          columnId="secondId"
          columnName="Second ID"
          sortDirection={sorted}
          onClick={column.getToggleSortingHandler()}
        />
      );
    },
  }),
  audienceTopologyColumnHelper.accessor("parentId", {
    header: ({ column }) => {
      const sorted = column.getIsSorted();

      return (
        <TableHeaderSortBtn
          columnId="parentId"
          columnName="Parent ID"
          sortDirection={sorted}
          onClick={column.getToggleSortingHandler()}
        />
      );
    },
  }),
  audienceTopologyColumnHelper.accessor("level", {
    header: ({ column }) => {
      const sorted = column.getIsSorted();

      return (
        <TableHeaderSortBtn
          columnId="level"
          columnName="Level"
          sortDirection={sorted}
          onClick={column.getToggleSortingHandler()}
        />
      );
    },
  }),
]);
