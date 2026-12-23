const TOKENS =
  /\/\/[^\n]*|\/\*[\s\S]*?\*\/|'(?:\\[\s\S]|[^'\\\n])*'|"(?:\\[\s\S]|[^"\\\n])*"|`(?:\\[\s\S]|[^`\\])*`|(?<![\w$.])\d+(?![\w.])/g;
const QUOTED_ID = /^(['"`])(\d+)\1$/;

const lineOf = (source, index) => source.slice(0, index).split('\n').length;

// finds IDs written as a number or as a whole string, never in comments or image names
function findIds(source, ids) {
  return [...source.matchAll(TOKENS)]
    .map(({ 0: token, index }) => ({ token, index, id: token.replace(QUOTED_ID, '$2') }))
    .filter(({ id }) => ids.has(id));
}

// replacements: { [currentId]: newId }; an ID must be in the file exactly once, otherwise nothing is replaced
export function replaceProductIds(source, replacements) {
  const ids = new Set(Object.keys(replacements));
  const found = findIds(source, ids);
  const lines = source.split('\n');

  const conflicts = [...ids]
    .map((id) => ({
      id,
      lines: found
        .filter((match) => match.id === id)
        .map(({ index }) => lineOf(source, index))
        .map((line) => ({ line, text: lines[line - 1].trim() })),
    }))
    .filter((conflict) => conflict.lines.length !== 1);

  if (conflicts.length > 0) return { conflicts, changes: [], content: source };

  const content = found.reduceRight(
    (text, { token, index, id }) =>
      text.slice(0, index) + token.replace(id, replacements[id]) + text.slice(index + token.length),
    source
  );
  const changes = content
    .split('\n')
    .map((after, index) => ({ line: index + 1, before: lines[index].trim(), after: after.trim() }))
    .filter(({ before, after }) => before !== after);

  return { conflicts, changes, content };
}
