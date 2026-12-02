{
  // 1. Check if real power data exists; if so, exit so the stream stays empty
  let realWatts = icu.streams.fixed_watts;
  let hasRealPower = realWatts && realWatts.some(w => w !== null && w > 0);

  if (!hasRealPower) {
  // if (true) { // <-- CHANGE HERE TO COMPARE WITH A REAL POWER METER
    // 2. Pull rider weight from activity/profile (fallback to 72kg + 8kg bike = 80kg)
    let riderWeight = icu.activity.icu_weight ?? icu.athlete.icu_weight ?? 72;
    let bikeWeight = 8; // 8 kg bike default
    let totalMass = riderWeight + bikeWeight;

    // 3. Gravel physics constants (tune these if estimates feel too high/low)
    const g = 9.81;        // Gravity (m/s^2)
    const rho = 1.225;     // Air density (kg/m^3)
    const crr = 0.0085;    // Rolling resistance (typical gravel tires on dirt/gravel)
    const cda = 0.38;      // Aerodynamic drag area (upright gravel riding position)

    let speed = icu.streams.velocity_smooth; // m/s
    let grade = icu.streams.grade_smooth;    // % grade (e.g., 5.0 = 5%)

    if (speed && grade) {
      for (let i = 0; i < data.length; i++) {
        let v = speed[i] || 0;
        let gr = (grade[i] || 0) / 100; // Convert percentage to decimal slope

        if (v <= 0.5) {
          data[i] = 0;
          continue;
        }

        let slopeAngle = Math.atan(gr);
        let fGravity = totalMass * g * Math.sin(slopeAngle);
        let fRolling = totalMass * g * Math.cos(slopeAngle) * crr;
        let fDrag = 0.5 * rho * cda * Math.pow(v, 2);

        let watts = (fGravity + fRolling + fDrag) * v;

        // Floor at 0W (coasting downhill) and cap unrealistic GPS spikes at 1500W
        data[i] = Math.max(0, Math.min(1500, Math.round(watts)));
      }
    }
  }
}
