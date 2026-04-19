const express = require("express");
const router = express.Router();

// =============================================
// PHYSICS ENGINE for Disaster Management
// All calculations based on real physics formulas
// =============================================

// POST /api/physics/flood - Flood physics calculations
router.post("/flood", (req, res) => {
  try {
    const { waterLevel, riverWidth, slope, manningN } = req.body;
    // Manning's equation: Q = (1/n) * A * R^(2/3) * S^(1/2)
    // A = cross-sectional area (width * depth)
    // R = hydraulic radius ≈ depth for wide channels
    const area = riverWidth * waterLevel; // m²
    const hydraulicRadius = (riverWidth * waterLevel) / (riverWidth + 2 * waterLevel); // m
    const flowRate = (1 / manningN) * area * Math.pow(hydraulicRadius, 2 / 3) * Math.pow(slope, 0.5); // m³/s

    // Hydrostatic pressure at bottom: P = ρgh
    const rho = 1000; // kg/m³ (water density)
    const g = 9.81; // m/s²
    const pressure = rho * g * waterLevel; // Pascal

    // Force on a 1m wide embankment: F = 0.5 * ρ * g * h²
    const forcePerMeter = 0.5 * rho * g * Math.pow(waterLevel, 2); // N/m

    // Flood risk level
    let riskLevel = "Low";
    let evacuationRadius = 0;
    if (waterLevel > 5) { riskLevel = "Critical"; evacuationRadius = 10; }
    else if (waterLevel > 3) { riskLevel = "High"; evacuationRadius = 5; }
    else if (waterLevel > 1.5) { riskLevel = "Moderate"; evacuationRadius = 2; }

    res.json({
      input: { waterLevel, riverWidth, slope, manningN },
      results: {
        flowRate: flowRate.toFixed(2),
        flowRateUnit: "m³/s",
        pressure: pressure.toFixed(2),
        pressureUnit: "Pascal",
        forcePerMeter: forcePerMeter.toFixed(2),
        forceUnit: "N/m",
        crossSectionalArea: area.toFixed(2),
        hydraulicRadius: hydraulicRadius.toFixed(3),
        riskLevel,
        evacuationRadius,
        evacuationUnit: "km",
      },
      formulas: {
        flowRate: "Manning's Equation: Q = (1/n) × A × R^(2/3) × S^(1/2)",
        pressure: "Hydrostatic: P = ρgh",
        force: "F = ½ρgh²",
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/physics/cyclone - Cyclone physics calculations
router.post("/cyclone", (req, res) => {
  try {
    const { windSpeed, airDensity = 1.225, structureArea } = req.body;
    // Wind speed in km/h to m/s
    const windSpeedMs = windSpeed / 3.6;

    // Dynamic pressure: q = 0.5 * ρ * v²
    const dynamicPressure = 0.5 * airDensity * Math.pow(windSpeedMs, 2); // Pascal

    // Wind force on structure: F = q * A * Cd (Cd ≈ 1.3 for buildings)
    const dragCoefficient = 1.3;
    const windForce = dynamicPressure * structureArea * dragCoefficient; // Newton

    // Kinetic energy per m²: KE = 0.5 * ρ * v²
    const kineticEnergyPerM2 = dynamicPressure; // J/m²

    // Saffir-Simpson scale category
    let category = "Tropical Depression";
    let damageLevel = "Minimal";
    let safeDistance = 50;
    if (windSpeed >= 252) { category = "Category 5"; damageLevel = "Catastrophic"; safeDistance = 500; }
    else if (windSpeed >= 209) { category = "Category 4"; damageLevel = "Extreme"; safeDistance = 300; }
    else if (windSpeed >= 178) { category = "Category 3"; damageLevel = "Major"; safeDistance = 200; }
    else if (windSpeed >= 154) { category = "Category 2"; damageLevel = "Moderate"; safeDistance = 100; }
    else if (windSpeed >= 119) { category = "Category 1"; damageLevel = "Minimal"; safeDistance = 75; }
    else if (windSpeed >= 63) { category = "Tropical Storm"; damageLevel = "Minor"; safeDistance = 30; }

    // Storm surge estimate (simplified): surge ≈ 0.5m per category
    const stormSurge = windSpeed >= 119 ? ((windSpeed - 119) / 30 + 1) * 0.5 : 0;

    res.json({
      input: { windSpeed, windSpeedMs: windSpeedMs.toFixed(2), airDensity, structureArea },
      results: {
        dynamicPressure: dynamicPressure.toFixed(2),
        dynamicPressureUnit: "Pascal",
        windForce: windForce.toFixed(2),
        windForceUnit: "Newton",
        kineticEnergyPerM2: kineticEnergyPerM2.toFixed(2),
        kineticEnergyUnit: "J/m²",
        category,
        damageLevel,
        safeDistance,
        safeDistanceUnit: "km from coast",
        estimatedStormSurge: stormSurge.toFixed(2),
        stormSurgeUnit: "meters",
      },
      formulas: {
        dynamicPressure: "q = ½ρv²",
        windForce: "F = q × A × Cd",
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/physics/earthquake - Earthquake physics calculations
router.post("/earthquake", (req, res) => {
  try {
    const { magnitude, depth, distance } = req.body;
    // Energy release: E = 10^(1.5M + 4.8) Joules
    const energy = Math.pow(10, 1.5 * magnitude + 4.8); // Joules

    // Peak Ground Acceleration (simplified Attenuation):
    // PGA = 0.1 * 10^(0.5*M) / (distance^1.6) in g
    const pga = (0.1 * Math.pow(10, 0.5 * magnitude)) / Math.pow(distance, 1.6);

    // Seismic wave velocity: P-wave ~6 km/s, S-wave ~3.5 km/s
    const pWaveArrival = distance / 6; // seconds
    const sWaveArrival = distance / 3.5; // seconds
    const warningTime = sWaveArrival - pWaveArrival; // seconds

    // Modified Mercalli Intensity (simplified)
    let intensity = "I - Not felt";
    let damageLevel = "None";
    let collapseRisk = "Very Low";
    if (magnitude >= 8.0) { intensity = "XII - Extreme"; damageLevel = "Total Destruction"; collapseRisk = "Extreme"; }
    else if (magnitude >= 7.0) { intensity = "X-XI - Extreme"; damageLevel = "Major"; collapseRisk = "Very High"; }
    else if (magnitude >= 6.0) { intensity = "VIII-IX - Severe"; damageLevel = "Moderate-Heavy"; collapseRisk = "High"; }
    else if (magnitude >= 5.0) { intensity = "VI-VII - Strong"; damageLevel = "Light-Moderate"; collapseRisk = "Moderate"; }
    else if (magnitude >= 4.0) { intensity = "IV-V - Moderate"; damageLevel = "Minor"; collapseRisk = "Low"; }

    // Tsunami risk for Bangladesh (Bay of Bengal)
    const tsunamiRisk = magnitude >= 7.5 && depth < 70 ? "HIGH - Evacuate coastal areas immediately" : 
                        magnitude >= 6.5 ? "MODERATE - Monitor alerts" : "LOW";

    res.json({
      input: { magnitude, depth, distance },
      results: {
        energyReleased: energy.toExponential(2),
        energyUnit: "Joules",
        peakGroundAcceleration: pga.toFixed(4),
        pgaUnit: "g (gravitational acceleration)",
        pWaveArrival: pWaveArrival.toFixed(1),
        sWaveArrival: sWaveArrival.toFixed(1),
        warningTime: warningTime.toFixed(1),
        timeUnit: "seconds",
        intensity,
        damageLevel,
        collapseRisk,
        tsunamiRisk,
      },
      formulas: {
        energy: "E = 10^(1.5M + 4.8) Joules",
        pga: "PGA = 0.1 × 10^(0.5M) / d^1.6",
        waveSpeed: "P-wave: 6 km/s | S-wave: 3.5 km/s",
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
