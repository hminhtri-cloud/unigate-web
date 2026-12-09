import {migrate} from './schema.mjs';
import {pool} from './db.mjs';
try{await migrate();console.log('Database schema ready; existing data preserved.');}
finally{await pool.end();}
