import { Command } from "commander";
import { prepareArguments } from "./arguments.js";

export async function runMcpCli(args = process.argv.slice(2)): Promise<void> {
  const program = new Command("oracle-mcp").description(
    "Start the Oracle MCP server on stdin and stdout, or over streamable HTTP with --http.",
  );
  // FORK(valkyriweb): shared streamable HTTP transport; see UPSTREAM.md.
  program.option("--http [port]", "Serve streamable HTTP on 127.0.0.1 (default port 8765).");
  const argv = prepareArguments(program, args);
  if (!argv) return;
  program.parse(argv, { from: "user" });
  const { startMcpServer } = await import("../mcp/server.js");
  await startMcpServer(args);
}
