import http from 'node:http';
const page = `<!doctype html><title>placeholder</title>
<label>Fi  rst <input></label>
<input placeholder="Search  products">
<input placeholder="Email ">`;
http.createServer((_, res) => { res.setHeader('content-type', 'text/html'); res.end(page); }).listen(4600, '127.0.0.1');
