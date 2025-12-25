import {
  createStore,
  deleteStore,
  getAllStores,
  getStoreById,
} from "../queries/storeQueries";
import type { Request, Response } from "express";

export const createStoreController = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }
    const store = await createStore(name);
    return res.status(201).json(store);
  } catch (error) {
    return res.status(500).json({ error: "Failed to create store" });
  }
};

export const getStoreByIdController = async (req: Request, res: Response) => {
  try {
    const idRaw = req.query.id;
    const id = Number(idRaw);

    if (!idRaw || Number.isNaN(id)) {
      return res.status(400).json({ error: "Valid numeric id is required" });
    }

    const store = await getStoreById(id);
    if (!store) return res.status(404).json({ error: "Store not found" });

    return res.status(200).json(store);
  } catch (error) {
    return res.status(500).json({ error: "Failed to get store" });
  }
};

export const getAllStoresController = async (req: Request, res: Response) => {
  try {
    const stores = await getAllStores();
    return res.status(201).json(stores);
  } catch (error) {
    return res.status(500).json({ error: "Failed to get any stores" });
  }
};

export const deleteStoreController = async (req: Request, res: Response) => {
  try {
    const idRaw = req.query.id;
    const id = Number(idRaw);

    if (!idRaw || Number.isNaN(id)) {
      return res.status(400).json({ error: "Valid numeric id is required" });
    }

    const deleted = await deleteStore(id);

    if (!deleted) {
      return res.status(404).json({ error: "Store not found" });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    return res.status(500).json({ error: "Failed to delete store" });
  }
};
