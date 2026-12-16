import mysql from "mysql2/promise";

const globalForMysql = globalThis;

export const pool =
  globalForMysql.mysqlPool ||
  mysql.createPool({
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "",
    database: process.env.DB_NAME || "nagitara",
    dateStrings: true,
    waitForConnections: true,
    connectionLimit: 5,
    ssl: process.env.DB_SSL === "true" ? { minVersion: "TLSv1.2" } : undefined
  });

if (process.env.NODE_ENV !== "production") globalForMysql.mysqlPool = pool;

export async function query(sql, values = []) {
  const [rows] = await pool.execute(sql, values);
  return rows;
}
