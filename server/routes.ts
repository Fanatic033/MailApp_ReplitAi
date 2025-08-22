import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertEmailSchema, updateEmailPrioritySchema, bulkUpdateEmailsSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all emails
  app.get("/api/emails", async (req, res) => {
    try {
      const emails = await storage.getAllEmails();
      res.json(emails);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch emails" });
    }
  });

  // Get email by ID
  app.get("/api/emails/:id", async (req, res) => {
    try {
      const email = await storage.getEmailById(req.params.id);
      if (!email) {
        return res.status(404).json({ error: "Email not found" });
      }
      res.json(email);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch email" });
    }
  });

  // Create new email
  app.post("/api/emails", async (req, res) => {
    try {
      const validatedData = insertEmailSchema.parse(req.body);
      const email = await storage.createEmail(validatedData);
      res.status(201).json(email);
    } catch (error) {
      res.status(400).json({ error: "Invalid email data" });
    }
  });

  // Update email priority
  app.patch("/api/emails/:id/priority", async (req, res) => {
    try {
      const updateData = updateEmailPrioritySchema.parse({
        id: req.params.id,
        priority: req.body.priority,
      });
      
      const updatedEmail = await storage.updateEmailPriority(updateData);
      if (!updatedEmail) {
        return res.status(404).json({ error: "Email not found" });
      }
      
      res.json(updatedEmail);
    } catch (error) {
      res.status(400).json({ error: "Invalid priority update data" });
    }
  });

  // Bulk update emails
  app.patch("/api/emails/bulk", async (req, res) => {
    try {
      const updateData = bulkUpdateEmailsSchema.parse(req.body);
      const updatedEmails = await storage.bulkUpdateEmails(updateData);
      res.json(updatedEmails);
    } catch (error) {
      res.status(400).json({ error: "Invalid bulk update data" });
    }
  });

  // Search emails
  app.get("/api/emails/search/:query", async (req, res) => {
    try {
      const emails = await storage.searchEmails(req.params.query);
      res.json(emails);
    } catch (error) {
      res.status(500).json({ error: "Failed to search emails" });
    }
  });

  // Filter emails by priority
  app.get("/api/emails/filter/priority/:priority", async (req, res) => {
    try {
      const emails = await storage.filterEmailsByPriority(req.params.priority);
      res.json(emails);
    } catch (error) {
      res.status(500).json({ error: "Failed to filter emails" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
