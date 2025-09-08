import express from "express";

import config from "@/config";
import router from "@/routes";

const app = express();

app.use("/", router);

app.use(express.json());

app.listen(config.PORT, config.HOST, () => {
    console.log(`Server is running on http://${config.HOST}:${config.PORT}`);
});

console.log(JSON.stringify(config, null, 2));