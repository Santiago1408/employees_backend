import { createPool } from "mysql2/promise";

export const pool = createPool({
    host: 'localhost',
    user: 'josue',
    password: 'josue1408',
    port: 3306,
    database: 'companydb',
})

