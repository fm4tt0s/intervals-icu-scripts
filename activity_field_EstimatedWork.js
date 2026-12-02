{
  let est = icu.streams.EstimatedPower; // <-- this stream MUST exist
  if (est && est.length > 0) {
    let totalJoules = 0;
    for (let i = 0; i < est.length; i++) {
      if (est[i] !== null && est[i] !== undefined) {
        totalJoules += est[i]; // Each 1-second sample in Watts equals Joules
      }
    }
    totalJoules > 0 ? Math.round(totalJoules / 1000) : null;
  }
}
