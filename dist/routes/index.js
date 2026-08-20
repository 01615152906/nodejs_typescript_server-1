"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fileDb_1 = require("../helpers/fileDb");
const parseBody_1 = __importDefault(require("../helpers/parseBody"));
const RouteHandler_1 = __importDefault(require("../helpers/RouteHandler"));
const sendJson_1 = __importDefault(require("../helpers/sendJson"));
(0, RouteHandler_1.default)("GET", "/", (req, res) => {
    (0, sendJson_1.default)(res, 200, {
        message: "Hello from node js with typescript...",
        path: req.url,
    });
});
(0, RouteHandler_1.default)("GET", "/api", (req, res) => {
    (0, sendJson_1.default)(res, 200, {
        message: "Health status ok",
        path: req.url,
    });
});
(0, RouteHandler_1.default)("POST", "/api/users", async (req, res) => {
    const body = await (0, parseBody_1.default)(req);
    // user json read
    const users = (0, fileDb_1.readUsers)();
    const newUser = {
        ...body,
    };
    users?.push(newUser);
    (0, fileDb_1.writeUsers)(users);
    (0, sendJson_1.default)(res, 201, { success: true, data: body });
});
(0, RouteHandler_1.default)("PUT", "/api/users/:id", async (req, res) => {
    const { id } = req.params;
    const body = await (0, parseBody_1.default)(req);
    const users = (0, fileDb_1.readUsers)();
    const index = users.findIndex((user) => user.id == id);
    if (index === -1) {
        (0, sendJson_1.default)(res, 404, {
            success: false,
            message: "user not found",
        });
    }
    users[index] = {
        ...users[index],
        ...body,
    };
    (0, fileDb_1.writeUsers)(users);
    (0, sendJson_1.default)(res, 202, {
        success: true,
        message: `id ${id} user updated`,
        data: users[index],
    });
});
