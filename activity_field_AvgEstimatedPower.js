{
  let est = icu.streams.EstimatedPower; // <-- this custom stream MUST exist
  if (est && est.length > 0) {
    let sum = 0;
    let count = 0;
    for (let i = 0; i < est.length; i++) {
      if (est[i] !== null && est[i] !== undefined) {
        sum += est[i];
        count++;
      }
    }
    count > 0 ? Math.round(sum / count) : null;
  }
}
