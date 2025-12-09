import { Document } from "mongoose";

export interface CategoryInterface extends Document {
  name: string;
  slug: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
