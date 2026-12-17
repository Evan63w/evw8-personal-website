export function choosePublishedAction(local, baseline, published) {
  if (local === null || local === baseline) return 'load';
  if (local === published) return 'record';
  return 'keep';
}
