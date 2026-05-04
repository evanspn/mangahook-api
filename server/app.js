const ApiKey = require("./middleware/apiKeyMiddleware")
const app = require("express")()
const bodyParser = require("body-parser")
const cors = require("cors")
const mangaRouter = require("./routes/mangaRouter")
const mangaListRouter = require("./routes/mangaListRouter")
const mangaSearch = require("./routes/mangaSearch")

require('dotenv').config()
app.use(cors())
app.use(bodyParser.json())

app.get("/", (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BoboMangaReader API</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', system-ui, sans-serif;
      background: #0d0d0d;
      color: #e0e0e0;
      min-height: 100vh;
      padding: 48px 24px;
    }
    .container { max-width: 800px; margin: 0 auto; }
    header { margin-bottom: 48px; }
    h1 {
      font-size: 2.4rem;
      font-weight: 800;
      background: linear-gradient(90deg, #ff6b6b, #ff9f43);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    header p { color: #888; margin-top: 8px; font-size: 1rem; }
    .badge {
      display: inline-block;
      background: #1a1a1a;
      border: 1px solid #333;
      border-radius: 6px;
      padding: 2px 10px;
      font-size: 0.75rem;
      color: #aaa;
      margin-top: 12px;
    }
    section { margin-bottom: 40px; }
    h2 { font-size: 1rem; text-transform: uppercase; letter-spacing: 0.1em; color: #666; margin-bottom: 16px; }
    .endpoint {
      background: #141414;
      border: 1px solid #222;
      border-radius: 10px;
      padding: 20px 24px;
      margin-bottom: 12px;
    }
    .endpoint-header { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
    .method {
      font-size: 0.7rem;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 4px;
      background: #1e3a2f;
      color: #4ade80;
      letter-spacing: 0.05em;
    }
    .path { font-family: 'Courier New', monospace; font-size: 0.95rem; color: #e0e0e0; }
    .desc { color: #777; font-size: 0.88rem; margin-bottom: 12px; }
    .params { border-top: 1px solid #1e1e1e; padding-top: 12px; margin-top: 4px; }
    .param { display: flex; gap: 12px; font-size: 0.83rem; margin-bottom: 6px; align-items: baseline; }
    .param-name { font-family: 'Courier New', monospace; color: #ff9f43; min-width: 120px; }
    .param-desc { color: #666; }
    .required { color: #ff6b6b; font-size: 0.7rem; margin-left: 4px; }
    .optional { color: #555; font-size: 0.7rem; margin-left: 4px; }
    footer { border-top: 1px solid #1a1a1a; padding-top: 24px; color: #444; font-size: 0.8rem; }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>BoboMangaReader API</h1>
      <p>A REST API for browsing, searching, and reading manga.</p>
      <span class="badge">v1.0.0</span>
    </header>

    <section>
      <h2>Authentication</h2>
      <div class="endpoint">
        <p class="desc">All requests require an API key passed via the <code style="color:#ff9f43">x-api-key</code> header.</p>
      </div>
    </section>

    <section>
      <h2>Endpoints</h2>

      <div class="endpoint">
        <div class="endpoint-header">
          <span class="method">GET</span>
          <span class="path">/api/search/:query</span>
        </div>
        <p class="desc">Search for manga by title.</p>
        <div class="params">
          <div class="param">
            <span class="param-name">:query<span class="required">*</span></span>
            <span class="param-desc">Search term (URL-encoded)</span>
          </div>
          <div class="param">
            <span class="param-name">?page<span class="optional">opt</span></span>
            <span class="param-desc">Page number (default: 1)</span>
          </div>
        </div>
      </div>

      <div class="endpoint">
        <div class="endpoint-header">
          <span class="method">GET</span>
          <span class="path">/api/mangaList</span>
        </div>
        <p class="desc">Browse manga by category, type, and status.</p>
        <div class="params">
          <div class="param">
            <span class="param-name">?category<span class="required">*</span></span>
            <span class="param-desc">Genre name (e.g. Action, Romance)</span>
          </div>
          <div class="param">
            <span class="param-name">?type<span class="required">*</span></span>
            <span class="param-desc">Sort order — <code style="color:#aaa">Latest</code>, <code style="color:#aaa">Newest</code>, <code style="color:#aaa">Top read</code></span>
          </div>
          <div class="param">
            <span class="param-name">?state<span class="required">*</span></span>
            <span class="param-desc">Status — <code style="color:#aaa">all</code>, <code style="color:#aaa">ongoing</code>, <code style="color:#aaa">completed</code></span>
          </div>
          <div class="param">
            <span class="param-name">?page<span class="optional">opt</span></span>
            <span class="param-desc">Page number (default: 1)</span>
          </div>
        </div>
      </div>

      <div class="endpoint">
        <div class="endpoint-header">
          <span class="method">GET</span>
          <span class="path">/api/manga/:id</span>
        </div>
        <p class="desc">Get manga details — cover, author, status, genres, and chapter list.</p>
        <div class="params">
          <div class="param">
            <span class="param-name">:id<span class="required">*</span></span>
            <span class="param-desc">Manga ID (from search or list results)</span>
          </div>
        </div>
      </div>

      <div class="endpoint">
        <div class="endpoint-header">
          <span class="method">GET</span>
          <span class="path">/api/manga/:id/:chapter</span>
        </div>
        <p class="desc">Get the page images for a specific chapter.</p>
        <div class="params">
          <div class="param">
            <span class="param-name">:id<span class="required">*</span></span>
            <span class="param-desc">Manga ID</span>
          </div>
          <div class="param">
            <span class="param-name">:chapter<span class="required">*</span></span>
            <span class="param-desc">Chapter identifier (from chapter list)</span>
          </div>
        </div>
      </div>
    </section>

    <footer>BoboMangaReader API &mdash; data sourced from mangakakalot.tv</footer>
  </div>
</body>
</html>`)
})

app.use(ApiKey)
app.use("/api/manga", mangaRouter)
app.use("/api/mangaList", mangaListRouter)
app.use("/api/search", mangaSearch)

if (require.main === module) {
    app.listen(process.env.PORT, () => {
        console.log(`Server Start On Port ${process.env.PORT} 🎉✨ `)
    })
}

module.exports = app