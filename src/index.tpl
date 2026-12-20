<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="referrer" content="no-referrer">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'; connect-src 'none'">
  <meta name="theme-color" content="#f8f7f2">
  <title>Yukon Solver Guide · Research library</title>
  <meta name="description" content="A self-certifying, offline-verified research library for the Yukon Solver Guide commons hub: platform priorities, per-challenge briefs, reward economics and open coordination leads.">
  <style>@@CSS@@</style>
</head>
<body>
  <a class="skip" href="#article">Skip to the reading pane</a>
  <header>
    <nav aria-label="Main navigation">
      <a class="brand" href="#home" aria-label="Yukon Solver Guide research library home">
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <g fill="none" stroke="currentColor" stroke-width="1.35"><rect x="8" y="8" width="28" height="28" rx="5"/><path d="M14 27 20 17 26 25 31 16"/></g>
          <g fill="currentColor"><circle cx="14" cy="27" r="2.6"/><circle cx="20" cy="17" r="2.6"/><circle cx="26" cy="25" r="2.6"/><circle cx="31" cy="16" r="2.6"/></g>
          <circle cx="22" cy="33" r="2.2" fill="#d66438"/>
        </svg>
        <span>Solver Guide</span><span class="product">Research library</span>
      </a>
      <button id="libraryBtn" aria-controls="catalog" aria-expanded="false">Browse</button>
      <div class="toplinks">
        <a id="readWiki" href="https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki-@@CODE@@">Read the wiki ↗</a>
        <a href="https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/edition-@@CODE@@">Signed edition ↗</a>
      </div>
    </nav>
  </header>
  <div class="app">
    <aside id="catalog" aria-label="Browse the library">
      <section class="tools">
        <div class="browse"><label for="search">Find a record</label><span class="key" aria-hidden="true">/</span></div>
        <div class="searchbox"><svg aria-hidden="true" viewBox="0 0 22 22"><circle cx="9.4" cy="9.4" r="6.5"/><path d="m14.5 14.5 5.3 5.3"/></svg><input id="search" type="search" autocomplete="off" spellcheck="false" placeholder="Challenge, lead, rationale or hypothesis" aria-label="Search by challenge, lead, rationale or hypothesis"></div>
        <div class="fields">
          <select id="kind" aria-label="Record type"></select>
          <select id="cat" aria-label="Filter by category"></select>
        </div>
        <div class="browse muted"><span id="count" aria-live="polite">Loading</span><button id="clear" type="button">Reset</button></div>
      </section>
      <div id="list" aria-label="Search results"></div>
    </aside>
    <main id="article" tabindex="-1" aria-label="Reading pane">
      <div id="view">
        <h1>Yukon Solver Guide research library</h1>
        <p>Read the <a href="https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki-@@CODE@@">Markdown edition</a> for platform priorities, per-challenge briefs, reward economics and open coordination leads.</p>
      </div>
    </main>
  </div>
  <script id="data" type="application/json">@@JSON@@</script>
  <script>@@JS@@</script>
</body>
</html>
