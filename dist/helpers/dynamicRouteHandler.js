"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const RouteHandler_1 = require("./RouteHandler");
function findDynamicRoute(method, url) {
    const methodMap = RouteHandler_1.routes.get(method);
    if (!methodMap)
        return null;
    for (const [routePath, handler] of methodMap.entries()) {
        // "/api/users/:id" --> ["api", "users", ":id"]
        const routeParts = routePath.split("/");
        // "/api/users/1" --> ["api", "users", "10"]
        const urlParts = url.split("/");
        if (routeParts.length !== urlParts.length)
            continue;
        const params = {}; //{id: 2}
        let matched = true;
        // "/api/users/:id"
        for (let i = 0; i < routeParts.length; i++) {
            if (routeParts[i]?.startsWith(":")) {
                params[routeParts[i]?.substring(1)] = urlParts[i]; // {id:1}
            }
            else if (routeParts[i] !== urlParts[i]) {
                matched = false;
                break;
            }
        }
        if (matched) {
            return { handler, params };
        }
    }
    return null;
}
exports.default = findDynamicRoute;
