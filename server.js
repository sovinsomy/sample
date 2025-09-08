const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

// Sample malware data (unchanged)
const malwareData = [
    { id: 1, name: "Ransomware", severity: "critical", frequency: "high", description: "Encrypts user files and demands cryptocurrency payment for decryption." },
    { id: 2, name: "Trojan", severity: "high", frequency: "medium", description: "Disguises as legitimate software to steal sensitive data." },
    { id: 3, name: "Adware", severity: "low", frequency: "high", description: "Displays intrusive pop-up ads on the user’s device." },
    { id: 4, name: "Spyware", severity: "medium", frequency: "medium", description: "Monitors user activity and collects personal information." },
    { id: 5, name: "Phishing", severity: "low", frequency: "high", description: "Uses fake emails to trick users into revealing credentials." },
    { id: 6, name: "Credential Stealer", severity: "high", frequency: "high", description: "Extracts login credentials from infected systems." },
    { id: 7, name: "Ransomware", severity: "high", frequency: "high", description: "Locks critical systems and demands payment for access." },
    { id: 8, name: "Trojan", severity: "medium", frequency: "medium", description: "Poses as a utility tool to install malicious payloads." },
    { id: 9, name: "Adware", severity: "low", frequency: "high", description: "Embeds ads in browsers, slowing down performance." },
    { id: 10, name: "Spyware", severity: "high", frequency: "medium", description: "Tracks browsing habits to steal financial data." },
    { id: 11, name: "Phishing", severity: "medium", frequency: "high", description: "Deploys fake websites mimicking banking portals." },
    { id: 12, name: "Credential Stealer", severity: "medium", frequency: "high", description: "Captures passwords via browser vulnerabilities." },
    { id: 13, name: "Ransomware", severity: "critical", frequency: "medium", description: "Encrypts corporate databases, targeting enterprises." },
    { id: 14, name: "Trojan", severity: "high", frequency: "medium", description: "Delivers remote access tools to attackers." },
    { id: 15, name: "Adware", severity: "low", frequency: "high", description: "Redirects searches to ad-heavy malicious sites." },
    { id: 16, name: "Spyware", severity: "medium", frequency: "medium", description: "Logs user inputs to gather confidential data." },
    { id: 17, name: "Phishing", severity: "low", frequency: "high", description: "Sends SMS scams to steal personal information." },
    { id: 18, name: "Credential Stealer", severity: "high", frequency: "high", description: "Exfiltrates credentials from cloud services." },
    { id: 19, name: "Ransomware", severity: "critical", frequency: "high", description: "Targets healthcare systems, locking patient records." },
    { id: 20, name: "Trojan", severity: "medium", frequency: "low", description: "Hides in pirated software to compromise systems." },
    { id: 21, name: "Adware", severity: "low", frequency: "high", description: "Injects banner ads into legitimate websites." },
    { id: 22, name: "Spyware", severity: "medium", frequency: "medium", description: "Collects data from IoT devices without consent." },
    { id: 23, name: "Phishing", severity: "low", frequency: "high", description: "Mimics social media login pages to steal accounts." },
    { id: 24, name: "Credential Stealer", severity: "high", frequency: "medium", description: "Targets enterprise VPN credentials." },
    { id: 25, name: "Ransomware", severity: "high", frequency: "high", description: "Encrypts files and spreads via network shares." },
    { id: 26, name: "Trojan", severity: "high", frequency: "medium", description: "Mimics system updates to install backdoors." },
    { id: 27, name: "Adware", severity: "low", frequency: "high", description: "Displays aggressive ads disrupting user experience." },
    { id: 28, name: "Spyware", severity: "high", frequency: "medium", description: "Monitors corporate networks for sensitive data." },
    { id: 29, name: "Phishing", severity: "medium", frequency: "high", description: "Uses cloned retail websites to capture payment info." },
    { id: 30, name: "Credential Stealer", severity: "medium", frequency: "high", description: "Steals credentials via keylogging scripts." },
    { id: 31, name: "Ransomware", severity: "critical", frequency: "medium", description: "Disables backups before encrypting files." },
    { id: 32, name: "Trojan", severity: "medium", frequency: "medium", description: "Infects via malicious email attachments." },
    { id: 33, name: "Adware", severity: "low", frequency: "high", description: "Alters browser settings to promote ads." },
    { id: 34, name: "Spyware", severity: "medium", frequency: "medium", description: "Collects data from mobile apps covertly." },
    { id: 35, name: "Phishing", severity: "low", frequency: "high", description: "Impersonates government agencies to steal IDs." }
];

// Get unique malware types (for the dropdown)
const uniqueTypes = [...new Set(malwareData.map(item => item.name))];

// Create server
const server = http.createServer((req, res) => {
    try {
        // Only allow GET requests
        if (req.method !== 'GET') {
            res.writeHead(405);
            res.end(JSON.stringify({ message: 'Method not allowed' }));
            return;
        }

        const parsedUrl = url.parse(req.url, true);
        const pathname = parsedUrl.pathname;
        const query = parsedUrl.query;

        // Serve static index.html for root path
        if (pathname === '/') {
            const filePath = path.join(__dirname, 'index.html');
            fs.readFile(filePath, (err, content) => {
                if (err) {
                    res.writeHead(500);
                    res.end(JSON.stringify({ message: 'Error serving page' }));
                    console.error('Error reading index.html:', err);
                    return;
                }
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(content);
            });
            return;
        }

        // Enable CORS for API routes
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Content-Type', 'application/json');

        if (pathname === '/api') {
            let result = malwareData;

            // Filter by malware type (exact match only)
            if (query.name) {
                result = result.filter(item => item.name.toLowerCase() === query.name.toLowerCase());
            }
            if (query.severity) {
                result = result.filter(item => item.severity.toLowerCase() === query.severity.toLowerCase());
            }
            if (query.frequency) {
                result = result.filter(item => item.frequency.toLowerCase() === query.frequency.toLowerCase());
            }

            res.writeHead(200);
            res.end(JSON.stringify(result));
        } else if (pathname === '/api/types') {
            // Endpoint for unique malware types
            res.writeHead(200);
            res.end(JSON.stringify(uniqueTypes));
        } else if (pathname === '/api/items') {
            // Endpoint for all names (with duplicates, for compatibility)
            res.writeHead(200);
            res.end(JSON.stringify(malwareData.map(item => item.name)));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({ message: "Not Found" }));
        }
    } catch (err) {
        res.writeHead(500);
        res.end(JSON.stringify({ message: 'Internal server error' }));
        console.error('Server error:', err);
    }
});

// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});