const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

// IP KAYDET
app.post('/save-ip', (req, res) => {
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const log = ip + " - " + new Date().toLocaleString() + "\n";

    fs.appendFileSync('ips.txt', log);

    res.json({ok:true});
});

// IP LİSTE
app.get('/ips', (req, res) => {
    if (!fs.existsSync('ips.txt')) return res.send("");
    res.send(fs.readFileSync('ips.txt', 'utf8'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server çalışıyor"));