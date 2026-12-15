export const mapProducts = (image, groups, pattern = '{date}_{name}{index}.png', defaultName = 'Prod') => {
  const counters = {};

  return groups.map((group) => {
    const { name = defaultName, ids = [] } = Array.isArray(group) ? { ids: group } : group;

    return ids.map((id) => {
      counters[name] = (counters[name] ?? 0) + 1;

      return {
        id,
        src: image(pattern.replaceAll('{name}', name), { index: counters[name] }),
      };
    });
  });
};
