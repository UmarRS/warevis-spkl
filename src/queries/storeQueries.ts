import pool from "../database"

export interface Store {
    id: number;
    name: string;
}
// C
export const createStore = async(name:String): Promise<Store> =>{
    const result = await pool.query(
        "INSERT INTO stores (name) VALUES ($1) RETURNING *",
        [name]
    );
    return result.rows[0]
}
// R
export const getStoreById = async(id: number): Promise<Store | null> =>{
    const result = await pool.query(
        "SELECT * FROM stores WHERE id = $1", [id]
    )
    return result.rows[0]
}
export const getAllStores = async(): Promise <Store[]> =>{
    const result = await pool.query(
        "SELECT * FROM stores ORDER BY name"
    )
    return result.rows;
}
// U
export const updateStore = async(id: number, name: string): Promise <Store> =>{
    const result = await pool.query(
        "UPDATE stores SET name = $1 WHERE id = $2 RETURNING *",
        [name, id]
    )
    return result.rows[0]
}
// D
export const deleteStore = async(id: number): Promise<boolean> =>{
    const result = await pool.query(
        "DELETE FROM stores WHERE id = $1", [id]
    )
    return result.rowCount !== null && result.rowCount >0;
}