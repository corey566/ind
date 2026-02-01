import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import fs from "fs";
import path from "path";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/meta-event", async (req, res) => {
    try {
      const { event_name, event_id, user_data, custom_data } = req.body;
      
      const configPath = path.resolve(process.cwd(), "public/config.json");
      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      
      const pixelId = config.facebookPixelId;
      const accessToken = process.env.FACEBOOK_ACCESS_TOKEN || config.facebookAccessToken;

      if (!pixelId || !accessToken || accessToken === "PASTE_YOUR_ACCESS_TOKEN_HERE") {
        return res.status(200).json({ success: false, message: "CAPI not configured" });
      }

      const clientIp = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
      const clientUserAgent = req.headers["user-agent"];

      const payload = {
        data: [
          {
            event_name,
            event_time: Math.floor(Date.now() / 1000),
            event_id,
            action_source: "website",
            user_data: {
              client_ip_address: clientIp,
              client_user_agent: clientUserAgent,
              ...user_data
            },
            custom_data,
          },
        ],
      };

      const response = await fetch(`https://graph.facebook.com/v18.0/${pixelId}/events?access_token=${accessToken}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      res.json({ success: true, result });
    } catch (error) {
      console.error("Meta CAPI Error:", error);
      res.status(500).json({ success: false, error: "Internal Server Error" });
    }
  });

  return httpServer;
}
