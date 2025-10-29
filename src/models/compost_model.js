import pool from "../config/db.js";

export const createCompostRecord = async (data) => {
  const {
    ph,
    kadar_air,
    suhu,
    kadar_n,
    kadar_p,
    kadar_k,
    kualitas,
    keterangan,
  } = data;

  await pool.query(
    "CALL insert_compost_reading($1,$2,$3,$4,$5,$6,$7,$8,$9)",
    [
      1,
      ph,
      kadar_air,
      suhu,
      kadar_n,
      kadar_p,
      kadar_k,
      kualitas,
      keterangan,
    ]
  );
};