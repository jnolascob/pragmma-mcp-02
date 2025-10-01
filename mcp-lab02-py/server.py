#!/usr/bin/env python
import sys
import asyncio
from typing import List

from mcp.server.fastmcp import FastMCP
from pydantic import BaseModel, Field

# -------------------------------------------------------
# 1) Inicializar servidor MCP (FastMCP)
#    FastMCP usa type hints/docstrings para definir tools
# -------------------------------------------------------
mcp = FastMCP("pragmma-mcp-lab02")

# -------------------------------------------------------
# 2) Type hints for better validation
# -------------------------------------------------------

# -------------------------------------------------------
# 3) Tools: greet y sum
# -------------------------------------------------------
@mcp.tool()
def greet(name: str) -> str:
   """Returns a friendly greeting message.
  
   Args:
       name: User name to greet
   """
   print(f"[tool:greet] called name='{name}'", file=sys.stderr)
   return f"Hello, {name}! 👋"

@mcp.tool()
def sum_numbers(values: List[float]) -> str:
   """Sums an array of numbers and returns the total as string.
  
   Args:
       values: Numbers to sum
   """
   print(f"[tool:sum] called with {len(values)} values", file=sys.stderr)
   total = sum(values)
   return str(total)

# -------------------------------------------------------
# 4) Entry point: servir por STDIO
#    (el cliente habla por stdin/stdout; logs → stderr)
# -------------------------------------------------------
async def main():
   # run_stdio_async() bloquea hasta que el cliente termine sesión
   await mcp.run_stdio_async()

if __name__ == "__main__":
   asyncio.run(main())