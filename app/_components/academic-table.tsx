import type { TableData } from "../_lib/types";

interface AcademicTableProps {
  data: TableData;
  caption?: string;
}

export function AcademicTable({ data, caption }: AcademicTableProps) {
  return (
    <figure className="my-10">
      {caption && (
        <figcaption className="mb-3 text-center font-[family-name:var(--font-lora)] text-sm font-semibold text-accent-navy md:text-base">
          {caption}
        </figcaption>
      )}
      <div className="overflow-x-auto rounded-sm border border-border-light">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead>
            <tr className="bg-accent-navy text-white">
              {data.headers.map((header, i) => (
                <th
                  key={i}
                  className="border-r border-accent-navy-light px-4 py-3 text-left font-semibold last:border-r-0"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className={
                  rowIdx % 2 === 0
                    ? "bg-parchment"
                    : "bg-parchment-dark/50"
                }
              >
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className="border-r border-border-light px-4 py-3 leading-relaxed text-text-primary last:border-r-0"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
