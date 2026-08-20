"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const config_1 = __importDefault(require("./config"));
const RouteHandler_1 = require("./helpers/RouteHandler");
require("./routes");
const dynamicRouteHandler_1 = __importDefault(require("./helpers/dynamicRouteHandler"));
const server = http_1.default.createServer((req, res) => {
    const method = req.method?.toUpperCase() || "";
    const path = req.url || "";
    const methodMap = RouteHandler_1.routes.get(method);
    const handler = methodMap?.get(path);
    if (handler) {
        handler(req, res);
    }
    else if ((0, dynamicRouteHandler_1.default)(method, path)) {
        const match = (0, dynamicRouteHandler_1.default)(method, path);
        req.params = match?.params;
        match?.handler(req, res);
    }
    else {
        res.writeHead(404, { "content-type": "application/json" });
        res.end(JSON.stringify({
            success: false,
            message: "Route not found!!!",
            path,
        }));
    }
});
server.listen(config_1.default.port, () => {
    console.log(`server is running on port ${config_1.default.port}`);
});
