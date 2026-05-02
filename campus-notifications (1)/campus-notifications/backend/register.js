const axios = require("axios");
require("dotenv").config();
 
const API = process.env.API_BASE;
 
async function register() {
  console.log("Calling /register...");
  try {
    const response = await axios.post(`${API}/register`, {
      email: "ka4987@srmist.edu.in",
      name: "Amaraneni Keerthi Chowdary",
      mobileNo: "7032694890",
      githubUsername: "keerthichowd",
      rollNo: "RA2311042010027",
      accessCode: "QkbpxH"
    });
 
    const { clientID, clientSecret } = response.data;
    console.log("\n✅ Copy these into your .env file:\n");
    console.log(`CLIENT_ID=${clientID}`);
    console.log(`CLIENT_SECRET=${clientSecret}`);
    console.log("\nDone. Don't run this again.");
  } catch (err) {
    console.error("Failed:", err.response?.data || err.message);
  }
}
 
register();