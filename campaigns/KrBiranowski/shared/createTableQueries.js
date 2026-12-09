export const createTableQueries = (ranges, additional = []) => [
  ...Object.entries(ranges).map(([name, tableRange]) => ({ name, tableRange})),
  ...additional,
];