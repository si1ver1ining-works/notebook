import pino from 'pino';
import fs from 'fs';

let destination;

if (process.env.NODE_ENV === 'test') {
    destination = fs.createWriteStream('/dev/null');
} else {
    destination = pino.destination();
}
    
const logger = pino({
    level: 'info'
}, destination);

export default logger;
