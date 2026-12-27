import { translateFilter } from './filter-engine.mjs';
const source = document.getElementById('source');
const mapping = document.getElementById('mapping');
const output = document.getElementById('output');
const status = document.getElementById('status');
const example = {
  "match": "all",
  "conditions": [
    {
      "field": "status",
      "operator": "is",
      "value": "Confirmed"
    },
    {
      "field": "guests",
      "operator": "greaterThan",
      "value": 2
    }
  ]
};
const exampleMap = {
  "status": "demo-status",
  "guests": "demo-guests"
};
function convert() {
  try {
    if (source.value.length > 30000 || mapping.value.length > 10000) throw new Error('Input is too large.');
    const result = translateFilter(JSON.parse(source.value), JSON.parse(mapping.value));
    output.textContent = JSON.stringify(result, null, 2);
    status.textContent = 'Converted successfully. ' + result.filters.length + ' conditions.';
    status.dataset.state = 'ok';
  } catch (error) {
    output.textContent = 'No output generated.';
    status.textContent = error instanceof Error ? error.message : 'Invalid input.';
    status.dataset.state = 'error';
  }
}
function reset() {
  source.value = JSON.stringify(example, null, 2);
  mapping.value = JSON.stringify(exampleMap, null, 2);
  convert();
}
document.getElementById('convert').addEventListener('click', convert);
document.getElementById('reset').addEventListener('click', reset);
reset();
