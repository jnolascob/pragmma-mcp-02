#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const zod_1 = require("zod");
const mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
/**
 * Servidor MCP (STDIO) con dos tools:
 *  - greet(name): string
 *  - sum(values: number[]): number
 * y logs a stderr para auditoría.
 */
// 1) Instancia del servidor
const server = new mcp_js_1.McpServer({
    name: "pragmma-mcp-lab02",
    version: "1.0.0",
});
// 2) Tool: greet
server.registerTool("greet", {
    title: "Greets a user",
    description: "Returns a friendly greeting",
    inputSchema: { name: zod_1.z.string().min(1) },
}, async ({ name }) => {
    console.error(`[tool:greet] called with name="${name}"`);
    return {
        content: [{ type: "text", text: `Hello, ${name}! 👋` }],
    };
});
// 3) Tool: sum
server.registerTool("sum", {
    title: "Sum array of numbers",
    description: "Returns the total of an array of numbers",
    inputSchema: { values: zod_1.z.array(zod_1.z.number()).min(1) },
}, async ({ values }) => {
    console.error(`[tool:sum] called with ${values.length} values`);
    const total = values.reduce((acc, v) => acc + v, 0);
    return { content: [{ type: "text", text: String(total) }] };
});
// 4) Transporte STDIO (JSON por línea)
const transport = new stdio_js_1.StdioServerTransport();
// 5) Conectar y escuchar
server.connect(transport);
// Mensaje de arranque (stderr = logs)
console.error("🔌 MCP server (STDIO) ready. Waiting for client...");
