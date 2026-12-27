// Independent offline demonstration. No provider endpoints or secrets.
export function translateFilter(source, fieldMap) {
  const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const isObject = x => x !== null && typeof x === "object" && !Array.isArray(x);
  if (!isObject(source) || !isObject(fieldMap)) throw new Error("Expected a filter object and a field mapping.");
  if (!["all", "any"].includes(source.match)) throw new Error("match must be all or any.");
  if (!Array.isArray(source.conditions) || source.conditions.length < 1 || source.conditions.length > 50) throw new Error("Provide 1–50 conditions.");
  const operators = {is:"equal", isNot:"not_equal", contains:"contains", greaterThan:"greater_than", lessThan:"less_than", isEmpty:"is_empty"};
  return {logic:source.match==="all"?"AND":"OR", filters:source.conditions.map((c,i)=>{
    const fail=message=>{throw new Error(`Condition ${i+1}: ${message}`);};
    if(!isObject(c)||typeof c.field!=="string"||!own(fieldMap,c.field)||typeof fieldMap[c.field]!=="string"||!fieldMap[c.field].trim()) fail("Unknown field or missing mapping.");
    if(typeof c.operator!=="string"||!own(operators,c.operator)) fail("Unsupported operator.");
    if(c.operator==="isEmpty") return {field:fieldMap[c.field],operator:operators[c.operator]};
    if(!own(c,"value")||!["string","number","boolean"].includes(typeof c.value)|| (typeof c.value==="number"&&!Number.isFinite(c.value)) ||(typeof c.value==="string"&&c.value.length>500)) fail("Unsupported value.");
    if(["greaterThan","lessThan"].includes(c.operator)&&typeof c.value!=="number") fail("A number is required.");
    if(c.operator==="contains"&&typeof c.value!=="string") fail("A string is required.");
    return {field:fieldMap[c.field],operator:operators[c.operator],value:c.value};
  })};
}
