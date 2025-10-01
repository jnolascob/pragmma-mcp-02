#!/usr/bin/env node
import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

/**
 * Servidor MCP (STDIO) con dos tools:
 *  - greet(name): string
 *  - sum(values: number[]): number
 * y logs a stderr para auditoría.
 */

// 1) Instancia del servidor
const server = new McpServer({
  name: "pragmma-mcp-lab02",
  version: "1.0.0",
});

// 2) Tool: greet
server.registerTool(
  "greet",
  {
    title: "Greets a user",
    description: "Returns a friendly greeting",
    inputSchema: { name: z.string().min(1) },
  },
  async ({ name }) => {
    console.error(`[tool:greet] called with name="${name}"`);
    return {
      content: [{ type: "text", text: `Hello, ${name}! 👋` }],
    };
  }
);

// 3) Tool: sum
server.registerTool(
  "sum",
  {
    title: "Sum array of numbers",
    description: "Returns the total of an array of numbers",
    inputSchema: { values: z.array(z.number()).min(1) },
  },
  async ({ values }) => {
    console.error(`[tool:sum] called with ${values.length} values`);
    const total = values.reduce((acc, v) => acc + v, 0);
    return { content: [{ type: "text", text: String(total) }] };
  }
);

// 4) Transporte STDIO (JSON por línea)
const transport = new StdioServerTransport();

// 5) Conectar y escuchar
server.connect(transport);

// Mensaje de arranque (stderr = logs)
console.error("🔌 MCP server (STDIO) ready. Waiting for client...");