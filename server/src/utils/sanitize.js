function escapeRegex(input) {
  return String(input || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function pickFields(source, allowedFields) {
  const result = {};
  if (!source || typeof source !== 'object') return result;
  for (const key of allowedFields) {
    if (source[key] !== undefined) {
      result[key] = source[key];
    }
  }
  return result;
}

module.exports = { escapeRegex, pickFields };
