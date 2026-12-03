function AccessBadge({ access }) {
  if (access === "Write") {
    return (
      <span class="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border border-orange-400/25 bg-orange-400/10 text-orange-800 dark:text-orange-300">
        Write
      </span>
    );
  }

  return (
    <span class="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border border-emerald-400/25 bg-emerald-400/10 text-emerald-800 dark:text-emerald-300">
      Read
    </span>
  );
}

export function CustomerAccountMcpToolsTable({ rows }) {
  return (
    <div class="[--page-padding:20px] overflow-x-auto flex w-[calc(100%+(var(--page-padding)*2))] my-[1em] py-[1em] -mx-[var(--page-padding)] max-w-none">
      <div class="px-[var(--page-padding)] grow max-w-none table">
        <table class="m-0 min-w-full w-full max-w-none table [&_th]:text-left">
          <thead>
            <tr>
              <th class="w-[1%] whitespace-nowrap pr-4">Category</th>
              <th class="w-[1%] whitespace-nowrap pr-4">Tool</th>
              <th class="w-[1%] whitespace-nowrap pr-4">Access</th>
              <th>What it does</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.tool}>
                <td class="w-[1%] whitespace-nowrap align-top pr-4">
                  {row.category}
                </td>
                <td class="w-[1%] whitespace-nowrap align-top pr-4">
                  <code class="whitespace-nowrap">{row.tool}</code>
                </td>
                <td class="w-[1%] whitespace-nowrap align-top pr-4">
                  <AccessBadge access={row.access} />
                </td>
                <td class="align-top min-w-[12rem]">{row.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}