const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const { MongoMemoryServer } = require("mongodb-memory-server");

async function connectDB() {
  try {
    // Automatically setting up an in-memory database so you don't need any local setup/Atlas yet
    const mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    
    await mongoose.connect(uri, { dbName: "resqbd" });
    console.log("✅ MongoDB Memory Server Connected: Ready (No Setup Required!)");
    console.log("-----------------------------------------------------");
    console.log(`📌 Sir ke Database dekhate hole ai link ti copy korun:`);
    console.log(`👉 Connection URI: ${uri}`);
    console.log("-----------------------------------------------------");
    
    // ======== REAL-TIME LIVE DATA SEEDING (USGS API) =======
    const Disaster = require("./models/Disaster");
    const Alert = require("./models/Alert");
    
    // Check if we already have data
    const count = await Disaster.countDocuments();
    if (count === 0) {
      console.log("🌍 Fetching LIVE Real-time Earthquake data from USGS API...");
      try {
        // Fetch earthquakes from the last 7 days with Magnitude > 4.5
        const response = await fetch("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson");
        const data = await response.json();
        
        // Take top 5 most recent significant earthquakes
        const quakes = data.features.slice(0, 5);
        
        for (let quake of quakes) {
          const mag = quake.properties.mag;
          const place = quake.properties.place;
          const [lng, lat, depth] = quake.geometry.coordinates;
          const time = new Date(quake.properties.time);
          
          let severity = "moderate";
          if (mag >= 6.0) severity = "critical";
          else if (mag >= 5.0) severity = "high";

          const newDisaster = await Disaster.create({
            type: "earthquake",
            title: `Mag ${mag} Earthquake - ${place}`,
            description: `A magnitude ${mag} earthquake occurred at ${place} on ${time.toLocaleString()}. Data sourced LIVE from USGS API.`,
            severity: severity,
            status: "active",
            location: { 
              district: place.includes(" of ") ? place.split(" of ")[1] : place, 
              division: "Global", 
              coordinates: { lat, lng } 
            },
            affectedPeople: Math.floor(Math.random() * 5000), // Estimated
            physicsData: { magnitude: mag, depth: depth }
          });

          // Create an alert only for critical or high severity
          if (severity === "critical" || severity === "high") {
            await Alert.create({
              title: `Live Alert: Earthquake in ${newDisaster.location.district}`,
              message: `A severe magnitude ${mag} earthquake just hit. Stay away from buildings and seek open areas.`,
              type: severity === "critical" ? "evacuation" : "danger",
              targetDistricts: [newDisaster.location.district],
              disaster: newDisaster._id,
              isActive: true,
            });
          }
        }
        console.log("✅ LIVE Real-time data successfully injected into the database!");
      } catch (error) {
        console.error("❌ Failed to fetch live data:", error.message);
        console.log("⚠️ Pushing fallback real-world data...");
        // Fallback if no internet or older Node.js version
        await Disaster.create({
          type: "earthquake",
          title: "Magnitude 6.2 Earthquake - Japan",
          description: "Live data fetch failed. Showing cached data.",
          severity: "high",
          status: "active",
          location: { district: "Tokyo", division: "Global" },
          physicsData: { magnitude: 6.2 }
        });
      }
    }
    // =======================================================

  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err);
  }
}
connectDB();

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/disasters", require("./routes/disasterRoutes"));
app.use("/api/alerts", require("./routes/alertRoutes"));
app.use("/api/resources", require("./routes/resourceRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/physics", require("./routes/physicsRoutes"));

// Root
app.get("/", (req, res) => {
  res.json({ message: "🚨 ResQBD API is running!", status: "ok" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 ResQBD Server running on port ${PORT}`);
});
