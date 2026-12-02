{
  let est = icu.streams.EstimatedPower; // <-- this custom stream must exist
  let ftp = icu.activity.icu_ftp || icu.athlete.icu_ftp; // Pulls your FTP at the time of the ride

  if (est && est.length >= 30 && ftp && ftp > 0) {
    let sumFourthPower = 0;
    let windowCount = 0;

    // 1. Calculate Normalized Power (30s rolling average to the 4th power)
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
      let intensityFactor = np / ftp;
      let durationSec = icu.activity.moving_time || windowCount;

      // 2. Calculate TSS
      let tss = ((durationSec * np * intensityFactor) / (ftp * 3600)) * 100;
      Math.round(tss);
    }
  }
}
