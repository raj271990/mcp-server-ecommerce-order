import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";

// Keeping in-memory data.
const orderId_To_Status = new Map<string, string>();
orderId_To_Status.set("ord1", "Placed");
orderId_To_Status.set("ord2", "Shipped");
orderId_To_Status.set("ord3", "Out for Delivery");
orderId_To_Status.set("ord4", "Delivered");
orderId_To_Status.set("ord5", "Cancelled");

function createServer(): McpServer {

    const server = new McpServer({
        name: "EcomOrderStatus",
        version: "1.0.0"
    });

    server.registerTool(
        "get-order-status",
        {
            description: "get the status of ecommerce order",
            inputSchema: z.object({
                orderId: z.string().min(4)
            })
        },
        async ({ orderId }) => {
            const status = orderId_To_Status.get(orderId);
            if (!status) {
                return {
                    content: [
                        {
                            type: "text",
                            text: `order ${orderId} was not found`
                        }
                    ],
                    isError: true
                }
            }
            return {
                content: [{
                    type: "text",
                    text: `status of the order is ${status}`
                }]
            }
        }
    );

    server.registerTool(
        "update-order-status",
        {
            description: "update the status of ecommerce order",
            inputSchema: z.object({
                orderId: z.string().min(4),
                newStatus: z.enum(["Placed", "Shipped", "Out for Delivery", "Delivered", "Cancelled"])
            })
        },
        async ({ orderId, newStatus }) => {
            if (!orderId_To_Status.get(orderId)) {
                return {
                    content: [
                        {
                            type: "text",
                            text: `order ${orderId} was not found`
                        }
                    ],
                    isError: true
                }
            }
            orderId_To_Status.set(orderId, newStatus);

            return {
                content: [
                    {
                        type: "text",
                        text: `status of order ${orderId} has been updated to ${newStatus}`
                    }
                ]
            }

        }
    )
    return server;
}

void serveStdio(createServer);
console.error("mcp server running on stdio");