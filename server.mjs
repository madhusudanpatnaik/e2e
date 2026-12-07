import http from 'node:http';
const page = `<!doctype html><title>codes</title>
<input type="checkbox" aria-label="agree">
<input type="number" aria-label="qty">
<input type="file" aria-label="one">`;
http.createServer((req, res) => {
  if (req.url === '/204') { res.statusCode = 204; res.end(); return; }
  if (req.url === '/report.csv') {
    res.setHeader('content-type', 'text/csv');
    res.setHeader('content-disposition', 'attachment; filename="report.csv"');
    res.end('a,b\n');
    return;
  }
  res.setHeader('content-type', 'text/html');
  res.end(page);
}).listen(4601, '127.0.0.1');
