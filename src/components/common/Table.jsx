"use client";

export default function Table({
  columns = [],
  data = [],
}) {
  return (
    <div className="overflow-x-auto rounded-lg bg-white shadow">

      <table className="min-w-full">

        <thead className="bg-blue-600 text-white">

          <tr>

            {columns.map((column, index) => (
              <th
                key={index}
                className="px-5 py-3 text-left"
              >
                {column}
              </th>
            ))}

          </tr>

        </thead>

        <tbody>

          {data.length > 0 ? (
            data.map((row, index) => (
              <tr
                key={index}
                className="border-b hover:bg-gray-50"
              >
                {row.map((cell, i) => (
                  <td
                    key={i}
                    className="px-5 py-3"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>

              <td
                colSpan={columns.length}
                className="py-6 text-center text-gray-500"
              >
                No Data Found
              </td>

            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}