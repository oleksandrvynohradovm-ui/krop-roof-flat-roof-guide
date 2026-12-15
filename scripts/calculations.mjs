const finite = value => typeof value === 'number' && Number.isFinite(value);
const positive = value => finite(value) && value > 0;
const nonnegative = value => finite(value) && value >= 0;
function numericResult(value, unit) {
  if (!finite(value)) throw Error('Calculation result exceeds supported numeric range');
  return { value, unit };
}

function decimalFraction(value) {
  const [mantissa, exponent = '0'] = String(value).toLowerCase().split('e');
  const decimals = mantissa.split('.')[1]?.length ?? 0;
  const scale = decimals - Number(exponent);
  const digits = BigInt(mantissa.replace('.', ''));
  return scale >= 0 ? [digits, 10n ** BigInt(scale)] : [digits * 10n ** BigInt(-scale), 1n];
}

function roundedProduct(left, right, upward) {
  const [a, b] = decimalFraction(left);
  const [c, d] = decimalFraction(right);
  const numerator = a * c;
  const denominator = b * d;
  const result = upward ? (numerator + denominator - 1n) / denominator : numerator / denominator;
  if (result > BigInt(Number.MAX_SAFE_INTEGER)) throw Error('Money result exceeds supported integer precision');
  return Number(result);
}

function purchaseCount(quantity, packSize) {
  const [a, b] = decimalFraction(quantity);
  const [c, d] = decimalFraction(packSize);
  const numerator = a * d;
  const denominator = b * c;
  const count = (numerator + denominator - 1n) / denominator;
  if (count > BigInt(Number.MAX_SAFE_INTEGER)) throw Error('Purchase count exceeds supported integer precision');
  return Number(count);
}

export function calculate(input) {
  const invalid = () => { throw Error('Invalid or incomplete calculation inputs'); };
  switch (input.operation) {
    case 'area': {
      const { length, width, opening = 0 } = input;
      if (![length, width].every(positive) || !nonnegative(opening) || opening > length * width) return invalid();
      return numericResult(length * width - opening, 'm2');
    }
    case 'consumption': {
      const { area, rate, coats, basis } = input;
      if (![area, rate].every(positive) || !['per-coat', 'complete'].includes(basis) || !['kg', 'L'].includes(input.unit)) return invalid();
      if (basis === 'per-coat' && (!Number.isInteger(coats) || coats < 1)) return invalid();
      return numericResult(area * rate * (basis === 'per-coat' ? coats : 1), input.unit);
    }
    case 'coverage': {
      if (![input.area, input.coverage].every(positive)) return invalid();
      return numericResult(input.area / input.coverage, 'L');
    }
    case 'packs': {
      if (![input.quantity, input.packSize].every(positive)) return invalid();
      return { value: purchaseCount(input.quantity, input.packSize), unit: 'count' };
    }
    case 'membrane': {
      const { field, seamLength, lap, layers } = input;
      if (!positive(field) || !nonnegative(seamLength) || !nonnegative(lap) || !Number.isInteger(layers) || layers < 1) return invalid();
      return numericResult((field + seamLength * lap) * layers, 'm2');
    }
    case 'removal': {
      if (![input.area, input.thickness, input.density].every(positive)) return invalid();
      return numericResult(input.area * input.thickness * input.density, 'kg');
    }
    case 'price': {
      if (!positive(input.area) || !nonnegative(input.low) || !nonnegative(input.high) || input.low > input.high) return invalid();
      return { low: roundedProduct(input.area, input.low, false), high: roundedProduct(input.area, input.high, true), unit: 'UAH' };
    }
    case 'lcc': {
      if (!finite(input.discount) || input.discount <= -1 || !Array.isArray(input.cashflows) || !input.cashflows.length || !input.cashflows.every(finite)) return invalid();
      return numericResult(input.cashflows.reduce((total, cost, year) => total + cost / (1 + input.discount) ** year, 0), 'UAH');
    }
    case 'cut-packing': {
      const { stockLength, cuts } = input;
      if (!positive(stockLength) || !Array.isArray(cuts) || !cuts.length || cuts.length > 12 || cuts.some(cut => !positive(cut) || cut > stockLength)) return invalid();
      const sorted = [...cuts].sort((a, b) => b - a);
      let best = cuts.length;
      function place(index, remaining) {
        if (index === sorted.length) { best = Math.min(best, remaining.length); return; }
        if (remaining.length >= best) return;
        const tried = new Set();
        for (let bin = 0; bin < remaining.length; bin++) {
          if (remaining[bin] + 1e-9 < sorted[index] || tried.has(remaining[bin])) continue;
          tried.add(remaining[bin]);
          const next = [...remaining]; next[bin] -= sorted[index];
          place(index + 1, next);
        }
        place(index + 1, [...remaining, stockLength - sorted[index]]);
      }
      place(0, []);
      return { value: best, unit: 'count' };
    }
    default: return invalid();
  }
}
