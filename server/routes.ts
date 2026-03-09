import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import multer from "multer";
import { spawn } from "child_process";
import path from "path";
import fs from "fs";

const upload = multer({ dest: 'uploads/' });

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Ensure uploads directory exists
  if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
  }

  app.get(api.predictions.list.path, async (req, res) => {
    try {
      const results = await storage.getPredictions();
      res.json(results);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.predictions.create.path, upload.single('image'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No image uploaded" });
      }

      const imagePath = path.resolve(req.file.path);
      
      // Call python script for prediction
      const pythonProcess = spawn('python3', ['predict.py', imagePath]);
      
      let pythonOutput = '';
      
      pythonProcess.stdout.on('data', (data) => {
        pythonOutput += data.toString();
      });
      
      pythonProcess.stderr.on('data', (data) => {
        console.error(`Python Error: ${data}`);
      });
      
      pythonProcess.on('close', async (code) => {
        try {
          if (code !== 0) {
            throw new Error(`Python script exited with code ${code}`);
          }
          
          const result = JSON.parse(pythonOutput);
          
          // Move file to public directory so it can be served
          const publicPath = path.join('client', 'public', 'images');
          if (!fs.existsSync(publicPath)) {
            fs.mkdirSync(publicPath, { recursive: true });
          }
          
          const newFilename = `${req.file.filename}${path.extname(req.file.originalname || '.jpg')}`;
          const destPath = path.join(publicPath, newFilename);
          fs.renameSync(imagePath, destPath);
          
          const imageUrl = `/images/${newFilename}`;
          
          const newPrediction = await storage.createPrediction({
            imageUrl,
            age: result.age,
            gender: result.gender,
            ethnicity: result.ethnicity
          });
          
          res.status(201).json(newPrediction);
        } catch (err) {
          console.error("Error processing prediction:", err);
          res.status(500).json({ message: "Failed to process prediction" });
        }
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}