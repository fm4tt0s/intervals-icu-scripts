{
  let est = icu.streams.EstimatedPower; // <-- this stream MUST exist
  let ftp = icu.activity.icu_ftp || icu.athlete.icu_ftp;

  if (est && est.length >= 30 && ftp && ftp > 0) {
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

    if (windowCount > 0) {
      let np = Math.pow(sumFourthPower / windowCount, 0.25);
      // Round to 2 decimal places (e.g., 0.78)
      Math.round((np / ftp) * 100) / 100;
    }
  }
}
