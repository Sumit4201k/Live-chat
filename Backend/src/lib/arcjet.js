import arcjet, { shield, slidingWindow } from "@arcjet/node";

import { ENV } from "./env.js";


const aj = arcjet({
  
  key: ENV.ARCJET_API_KEY,
  rules: [
    // Shield protects your app from common attacks e.g. SQL injection
    shield({ mode: "LIVE" }),
    // Create a token bucket rate limit. Other algorithms are supported.
    slidingWindow({
      mode: "LIVE",
      // Tracked by IP address by default, but this can be customized
      // See https://docs.arcjet.com/fingerprints
      //characteristics: ["ip.src"],
      max:100,
      interval:60 // Bucket capacity of 10 tokens
    }),
  ],
});

export default aj;
