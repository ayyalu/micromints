import { config } from "dotenv";
import express from "express";
import { paymentMiddleware, Resource } from "x402-express";
config();

const facilitatorUrl = process.env.FACILITATOR_URL as Resource;
const payTo = process.env.ADDRESS as `0x${string}`;

if (!facilitatorUrl || !payTo) {
  console.error("Missing required environment variables");
  process.exit(1);
}


const app = express();

app.use(
  paymentMiddleware(
    payTo,
    {
      "/tokenprice": {
        // USDC amount in dollars
        price: "$0.001",
        // network: "base" // uncomment for Base mainnet
        //network: "base-sepolia",
		network:"avalanche-fuji",
      },
      "/testpay": {
        // Define atomic amounts in any EIP-3009 token
        price: {
          amount: "1",
          asset: {
            address: "0xf6ada206fe4d8a95f8aa0f391430757eb37587ca",
            decimals: 18,
            eip712: {
              name: "EXMP",
              version: "1",
            },
          },
        },
        // network: "base" // uncomment for Base mainnet
        network: "avalanche-fuji",
      },
    },
    {
      url: facilitatorUrl,
    },
  ),
);

app.get("/freeAPI", (req, res) => {
  res.send("This API is free without Payments");
});

app.get("/tokenprice", (req, res) => {
	
	console.log("Requestion API..................");
	
	res.send({
		tokensymbol:"AVAX",
		tokenname:"Avalanche",
		price: "$24.33",
		timestamp: new Date(),
	});
	
	console.log("Request Completed.............")
});

app.get("/testpay", (req, res) => {
  res.send({
    content: "This is premium content",
  });
});

app.listen(4021, () => {
  console.log(`Server listening at http://localhost:${4021}`);
});
