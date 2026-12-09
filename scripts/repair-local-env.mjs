// Recover only missing local MySQL settings from UniGate's existing container.
// Never reset the database, change passwords, or print secrets.
import {readFile,writeFile,chmod} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {parse} from 'dotenv';
import mysql from 'mysql2/promise';

const path=new URL('../.env',import.meta.url);
const original=await readFile(path,'utf8'),current=parse(original);
const [container]=JSON.parse(execFileSync('docker',['inspect','unigate-db-1'],{encoding:'utf8'}));
const labels=container.Config?.Labels||{},port=container.NetworkSettings?.Ports?.['3306/tcp']?.find(p=>p.HostIp==='127.0.0.1');
if(labels['com.docker.compose.project']!=='unigate'||labels['com.docker.compose.service']!=='db'||!port)throw new Error('Không xác nhận được đúng MySQL local của UniGate; chưa thay đổi .env.');
const environment=Object.fromEntries((container.Config.Env||[]).map(value=>{const index=value.indexOf('=');return [value.slice(0,index),value.slice(index+1)];}));
for(const key of ['MYSQL_DATABASE','MYSQL_USER','MYSQL_PASSWORD','MYSQL_ROOT_PASSWORD'])if(!environment[key])throw new Error(`Container thiếu ${key}; chưa thay đổi .env.`);
const recovered={MYSQL_HOST:'127.0.0.1',MYSQL_PORT:port.HostPort,MYSQL_DATABASE:environment.MYSQL_DATABASE,MYSQL_USER:environment.MYSQL_USER,MYSQL_PASSWORD:environment.MYSQL_PASSWORD,MYSQL_ROOT_PASSWORD:environment.MYSQL_ROOT_PASSWORD,MYSQL_SSL:'false',COOKIE_SECURE:'false',PORT:'3001'};
const additions=Object.entries(recovered).filter(([key])=>!current[key]?.trim());
if(!additions.length){console.log('Cấu hình MySQL đã có; giữ nguyên .env.');process.exit(0);}
const merged={...recovered,...Object.fromEntries(Object.entries(current).filter(([,value])=>value.trim()))};
if(merged.MYSQL_HOST!=='127.0.0.1'||merged.MYSQL_PORT!==port.HostPort)throw new Error('Cấu hình hiện tại không trỏ tới container local đã xác minh; chưa thay đổi .env.');
let connection;
try{
  connection=await mysql.createConnection({host:merged.MYSQL_HOST,port:Number(merged.MYSQL_PORT),database:merged.MYSQL_DATABASE,user:merged.MYSQL_USER,password:merged.MYSQL_PASSWORD});
  await connection.query('SELECT 1');
}catch{throw new Error('Không xác thực được MySQL bằng cấu hình khôi phục; chưa thay đổi .env.');}
finally{await connection?.end();}
const backup=new URL(`../.env.recovery-${Date.now()}.local`,import.meta.url);
await writeFile(backup,original,{flag:'wx',mode:0o600});
await writeFile(path,`${original.trimEnd()}\n\n# Recovered from the verified running UniGate MySQL container.\n${additions.map(([key,value])=>`${key}=${JSON.stringify(value)}`).join('\n')}\n`);
await chmod(path,0o600);
console.log(`Đã khôi phục ${additions.length} biến local còn thiếu; giữ nguyên cấu hình Gmail. Bản sao cấu hình trước khi sửa: ${backup.pathname.split('/').at(-1)} (Git bỏ qua).`);
