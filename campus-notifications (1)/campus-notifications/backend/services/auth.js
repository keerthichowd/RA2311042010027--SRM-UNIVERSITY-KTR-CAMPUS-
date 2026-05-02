const axios = require("axios");
require("dotenv").config();

let tokenCache = null;

async function getToken() {
  if (tokenCache) return tokenCache;

  console.log("[INFO] Fetching access token...");

  try {
    const res = await axios.post(
      `${process.env.API_BASE_URL}/auth`,
      {
        email: process.env.EMAIL,
        name: process.env.NAME,
        rollNo: process.env.ROLL_NO,
        accessCode: process.env.ACCESS_CODE,
        clientID: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
      }
    );

    tokenCache = res.data.access_token;

    console.log("[INFO] Token fetched successfully");

    return tokenCache;

  } catch (err) {
    console.error("Auth error details:", err.message);
    throw err;
  }
}

module.exports = { getToken };