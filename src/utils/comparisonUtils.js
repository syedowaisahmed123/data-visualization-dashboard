// Utility to normalize comparison data for selected coins
export function buildComparisonDataMulti(coinsHistory) {
  if (!coinsHistory) return [];

  const coinIds = Object.keys(coinsHistory);
  if (coinIds.length === 0) return [];

  const length = Math.max(...coinIds.map(id => coinsHistory[id]?.length || 0));
  const data = [];

  for (let i = 0; i < length; i++) {
    const point = { time: i };
    coinIds.forEach(id => {
      const price = coinsHistory[id]?.[i]?.price || 0;
      const startPrice = coinsHistory[id]?.[0]?.price || 1;
      point[id] = ((price - startPrice) / startPrice) * 100;
      point.time = coinsHistory[id]?.[i]?.time || i;
    });
    data.push(point);
  }

  return data;
}
