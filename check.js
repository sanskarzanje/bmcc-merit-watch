const https = require("https");

https.get("https://www.bmcc.ac.in/fy-admission", (res) => {
  let data = "";

  res.on("data", (chunk) => {
    data += chunk;
  });

  res.on("end", () => {
    const text = data.toLowerCase();

    if (
      text.includes("merit list") ||
      text.includes("meritlist") ||
      text.includes("fybcom") ||
      text.includes(".pdf")
    ) {
      console.log("Potential merit list or PDF found!");
    } else {
      console.log("No merit list detected.");
    }
  });
});