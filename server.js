const express = require("express");
const axios = require("axios");
const app = express();

const LAMBDA_URL = "https://03xkaueiu1.execute-api.us-east-2.amazonaws.com/say";


app.get("/say", async (req, res) => {
  try {
    const keyword = req.query.keyword;
    if (!keyword) {
      return res.status(400).json({ error: "keyword is required" });
    }

    // Forward request to Lambda
    const response = await axios.get(LAMBDA_URL, {
      params: { keyword },
    });

    // Return Lambda’s response
    res.send(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
  console.log("Done");
});