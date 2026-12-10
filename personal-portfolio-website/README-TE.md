# వ్యక్తిగత పోర్ట్‌ఫోలియో వెబ్‌సైట్

ఇది HTML, CSS, JavaScript, Node.js, Express మరియు MongoDB ఉపయోగించి తయారుచేసిన పూర్తి-స్టాక్ పోర్ట్‌ఫోలియో ప్రాజెక్ట్.

## 1. అవసరమైనవి
- Windows ల్యాప్‌టాప్
- Node.js (LTS వెర్షన్)
- VS Code
- MongoDB Atlas ఖాతా (Contact Form సందేశాలు సేవ్ చేయడానికి)

## 2. ప్రాజెక్ట్‌ను తెరవడం
1. ZIP ఫైల్‌ను Extract చేయండి.
2. VS Code తెరవండి.
3. File → Open Folder ద్వారా `personal-portfolio-website` ఫోల్డర్‌ను ఎంచుకోండి.
4. VS Code Terminal తెరవండి.

## 3. ప్యాకేజీలు ఇన్‌స్టాల్ చేయడం
Terminalలో:
```bash
npm install
```

## 4. MongoDB సెటప్
1. MongoDB Atlasలో ఉచిత క్లస్టర్ సృష్టించండి.
2. Database User సృష్టించి username/password పెట్టండి.
3. Network Accessలో మీ IP addressను అనుమతించండి.
4. Connect → Drivers నుంచి connection string కాపీ చేయండి.
5. ప్రాజెక్ట్‌లో `.env.example` ఫైల్‌ను కాపీ చేసి `.env` అనే పేరుతో సేవ్ చేయండి.
6. `.env`లో `MONGODB_URI` స్థానంలో మీ connection string పెట్టండి.
7. మీ passwordలో ప్రత్యేక అక్షరాలు ఉంటే వాటిని URL encode చేయాల్సి రావచ్చు.
**మీ `.env` ఫైల్‌ను GitHubలో ఎప్పుడూ upload చేయకండి.**

MongoDB లేకుండా కూడా వెబ్‌సైట్ తెరుచుకుంటుంది; కానీ Contact Form సందేశాలు databaseలో సేవ్ కావు.

## 5. ప్రాజెక్ట్ నడపడం
```bash
npm start
```
Browserలో `http://localhost:3000` తెరవండి.

## 6. మీ వివరాలు మార్చడం
`public/index.html`లో:
- `Your Name` స్థానంలో మీ పేరు
- విద్యార్హతలు, నైపుణ్యాలు
- మీ నిజమైన ప్రాజెక్టుల వివరాలు
- మీ GitHub, LinkedIn, ఇమెయిల్ లింకులు

మీకు తెలియని నైపుణ్యాలను తెలిసినట్లుగా చూపించకండి. నేర్చుకుంటున్నవి అని రాయవచ్చు.

## 7. ప్రాజెక్ట్‌లో ఏముంది?
- Responsive Portfolio UI
- Home, About, Skills, Projects, Contact విభాగాలు
- Mobile navigation menu
- Node.js + Express backend
- MongoDBలో Contact Form సందేశాల నిల్వ
- Health check: `http://localhost:3000/api/health`

## 8. GitHubకు upload చేయడం
```bash
git init
git add .
git commit -m "Create personal portfolio website"
```
GitHubలో కొత్త repository సృష్టించి అక్కడ చూపించే commandsతో push చేయండి. `.env` మరియు `node_modules` upload కావు.
