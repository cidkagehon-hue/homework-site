# node-lab (Week 14 Friday)

A simple Node.js server made with the built-in `http` module.

```bash
npm install
cp .env.example .env   # PORT=4000
npm start
```

| Route | Answer |
| --- | --- |
| `GET /` | 200 `Welcome` |
| `GET /time` | 200 `{ "time": "..." }` |
| `GET /data` | 200, the contents of `data.json` (bonus) |
| anything else | 404 `Not Found` |
