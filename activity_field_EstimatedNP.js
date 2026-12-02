{
  let est = icu.streams.EstimatedPower; // <-- this custom stream MUST exist
  if (est && est.length >= 30) {
    let sumFourthPower = 0;
    let windowCount = 0;

    for (let i = 29; i < est.length; i++) {
      let windowSum = 0;
      let validPoints = 0;

      for (let j = i - 29; j <= i; j++) {
        if (est[j] !== null && est[j] !== undefined) {
          windowSum += est[j];
          validPoints++;
        }
      }

      if (validPoints === 30) {
        let rollingAvg30s = windowSum / 30;
        sumFourthPower += Math.pow(rollingAvg30s, 4);
        windowCount++;
      }
    }

    windowCount > 0 ? Math.round(Math.pow(sumFourthPower / windowCount, 0.25)) : null;
  }
}
