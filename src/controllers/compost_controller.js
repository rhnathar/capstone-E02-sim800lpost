import { createCompostRecord } from '../models/compost_model.js';

export const CompostController = {
  async create(req, res) {
    try {
      const result = await createCompostRecord(req.body);
      res.status(201).json({ message: "Record inserted successfully" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to insert compost reading' });
    }
  }
};
