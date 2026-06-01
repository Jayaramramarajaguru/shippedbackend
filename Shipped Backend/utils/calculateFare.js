const calculateFare = (
  baseFare,
  distance
) => {

  const perKmRate = 12;

  const fare =
    Number(baseFare) +
    Number(distance) *
      perKmRate;

  return fare;
};

module.exports = calculateFare;