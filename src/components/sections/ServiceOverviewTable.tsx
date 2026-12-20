import type { ServiceOverviewTableData } from "@/content/services-aeo";

export function ServiceOverviewTable({
  id,
  table,
}: {
  id: string;
  table: ServiceOverviewTableData;
}) {
  return (
    <section id={id} className="care-section" aria-labelledby={`${id}-title`}>
      <div className="care-wrap">
        <div className="care-section-head">
          <h2 id={`${id}-title`}>{table.heading}</h2>
          <p>{table.intro}</p>
        </div>
        <div className="care-overview-scroll">
          <table className="care-overview-table">
            <caption>{table.caption}</caption>
            <thead>
              <tr>
                {table.columns.map((column) => (
                  <th key={column} scope="col">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
