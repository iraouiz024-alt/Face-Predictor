import { db } from "./db";
import { predictions, type Prediction, type InsertPrediction } from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  getPredictions(): Promise<Prediction[]>;
  createPrediction(prediction: InsertPrediction): Promise<Prediction>;
}

export class DatabaseStorage implements IStorage {
  async getPredictions(): Promise<Prediction[]> {
    return await db.select().from(predictions).orderBy(desc(predictions.createdAt));
  }

  async createPrediction(prediction: InsertPrediction): Promise<Prediction> {
    const [newPrediction] = await db.insert(predictions).values(prediction).returning();
    return newPrediction;
  }
}

export const storage = new DatabaseStorage();