import DataTable from "@/components/DataTable";

export const CoinOverviewFallback = () => {
  return (
    <div id="coin-overview-fallback">
      <div className="header">
        <div className="header-image skeleton" />
        <div className="info">
          <div className="header-line-sm skeleton" />
          <div className="header-line-lg skeleton" />
        </div>
      </div>

      <ul className="flex gap-2 px-1 pb-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <li key={index} className="period-button-skeleton skeleton" />
        ))}
      </ul>

      <div className="chart">
        <div className="chart-skeleton skeleton" />
      </div>
    </div>
  );
};

type TrendingCoinsFallbackRow = {
  id: string;
};

export const TrendingCoinsFallback = () => {
  const rows: TrendingCoinsFallbackRow[] = Array.from({ length: 6 }).map(
    (_, index) => ({ id: `row-${index}` }),
  );

  const columns: DataTableColumn<TrendingCoinsFallbackRow>[] = [
    {
      header: "Name",
      cellClassName: "name-cell",
      cell: () => (
        <div className="name-link">
          <div className="name-image skeleton" />
          <div className="name-line skeleton" />
        </div>
      ),
    },
    {
      header: "24h Change",
      cellClassName: "change-cell",
      cell: () => (
        <div className="price-change">
          <div className="change-icon skeleton" />
          <div className="change-line skeleton" />
        </div>
      ),
    },
    {
      header: "Price",
      cellClassName: "price-cell",
      cell: () => <div className="price-line skeleton" />,
    },
  ];

  return (
    <div id="trending-coins-fallback">
      <h4>Trending Coins</h4>
      <DataTable
        data={rows}
        columns={columns}
        rowKey={(row) => row.id}
        headerCellClassName="py-3!"
        bodyCellClassName="py-2!"
        tableClassName="trending-coins-table"
      />
    </div>
  );
};
