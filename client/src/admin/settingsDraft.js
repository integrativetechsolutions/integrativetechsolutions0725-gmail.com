// Background refreshes may update untouched fields, but never overwrite typing.
export function mergeSettingsDraft(current, latest, editedKeys) {
  const next = { ...latest };
  for (const key of editedKeys) next[key] = current[key];
  return next;
}
