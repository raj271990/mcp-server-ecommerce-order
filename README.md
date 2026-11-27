# MCP Server for an online store's order state

This is a sample implementation to understand and learn creating an MCP server over stdio using MCP Typescript SDK. An order goes through multiple states like Placed, Shipped, Delivered etc. This implementation exposes tools like get-order-status and update-order-status for say an online/ecommerce store's order status. This implementation uses in-memory data for order status mapped by order-id in a dictionary instead of actual apis or DB queries.

## Features

- Tool to get order status
- Tool to update order status

## Installation

- Node is required to be installed.
- VS Code with AI chat assistant.
- Clone the repository.
- Run 'npm install' in root dir.

## Usage

- Run 'npx tsx src/index.ts' in root dir to get the server up and running on stdio. Prompt the AI chat within vscode to get an order status or update an order status. We can observe the tool getting used for the user prompts in the chat session. Refer order-ids in the dictionary used in src/index.ts to use as part of the prompts.

- Few example prompts:
  - what is the status my ecommerce order having order id ord2 ?
  - update the status of ecommerce order with order id ord2 to Delivered.

- Ctr + c to stop the mcp server.

- Run 'npx @modelcontextprotocol/inspector npx tsx src/index.ts' in root dir to view the tools in MCP inspector which would open in browser. The tools can be tested within the inspector in browser. (Ctrl + c - to stop the server)