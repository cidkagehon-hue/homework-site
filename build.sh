#!/bin/bash
cd "$(dirname "$0")"
LAST_WEEK=15       # change this number to show more weeks

count() { ls $1 2>/dev/null | wc -l | tr -d ' '; }

{
cat <<'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ankhaa's Homework Hub</title>
  <meta name="description" content="Ankhaa's weekly Web Programming (K0126002) homework at Gachon University: HTML, CSS, JavaScript, APIs and React.">
  <meta name="theme-color" content="#14532d">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@700&family=Nunito:wght@400;600;700&display=swap">
  <link rel="stylesheet" href="style.css?v=7">
  <script src="assets/xmas-scene.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to main content</a>
  <header>
    <h1>Ankhaa's Homework Hub</h1>
    <p>Web Programming · Gachon University</p>
    <p class="header-links"><a href="https://cidkagehon-hue.github.io/portfolio/">My portfolio</a> · <a href="https://github.com/cidkagehon-hue">GitHub</a> · <a href="grade-review.html">Task evidence for grade review</a></p>
  </header>
  <main id="main" tabindex="-1">
    <section class="view" id="view-weeks">
      <a class="portfolio-banner review-banner" href="grade-review.html">
        <span class="pb-title">📋 For Professor Toshpulatov: Task evidence for grade review</span>
        <span class="pb-text">Every task from the lecture notes (Weeks 2–15, team project, portfolio): what was required, what I completed, and a link to each submission. 앙흐어르길 · 202637470</span>
        <span class="pb-go">Open the review page →</span>
      </a>
      <a class="portfolio-banner" href="https://cidkagehon-hue.github.io/portfolio/">
        <span class="pb-title">My personal page (portfolio)</span>
        <span class="pb-text">A React app with React Router: Home, About, Projects, Contact. It also holds the React parts of Weeks 11–13: weather by city or latitude/longitude, profile editor, learning list.</span>
        <span class="pb-go">Open portfolio →</span>
      </a>
      <a class="portfolio-banner finora-banner" href="FINORA/index.html">
        <span class="pb-title">FINORA · Team Project</span>
        <span class="pb-text">Our personal finance manager: dashboard, transactions, budgets, analytics and savings goals, plus the project presentation.</span>
        <span class="pb-go">Open FINORA →</span>
      </a>
      <p class="finora-quick"><a href="FINORA/proposal/">📄 Team proposal</a> · <a href="FINORA/app/index.html">Live app</a> · <a href="FINORA/index.html">Project website</a></p>
      <h2>Choose a week</h2>
      <div class="week-grid">
EOF

# ---- Level 1: week boxes ----
for w in $(seq 1 $LAST_WEEK); do
  total=$(count "week$w-*/*.html")
  if [ "$w" -eq 1 ]; then
    echo "        <button class=\"week-card\" data-target=\"week-1\"><span class=\"week-name\">FINORA</span><span class=\"week-info\">Team project · site, app, slides</span></button>"
    continue
  fi
  if [ "$total" -gt 0 ]; then
    echo "        <button class=\"week-card\" data-target=\"week-$w\"><span class=\"week-name\">Week $w</span><span class=\"week-info\">$total assignments</span></button>"
  else
    echo "        <button class=\"week-card empty\" disabled><span class=\"week-name\">Week $w</span><span class=\"week-info\">Coming soon</span></button>"
  fi
done
echo "      </div>"
echo "    </section>"

cat <<'EOF'
    <section class="view" id="week-1" hidden>
      <button class="back-btn" data-target="view-weeks">← All weeks</button>
      <h2>FINORA · Team Project</h2>
      <p class="finora-sub">Personal finance management · Ankhorgil &amp; Anar</p>
      <div class="week-grid finora-links">
        <a class="week-card" href="FINORA/index.html"><span class="week-name">Project website</span><span class="week-info">Idea, features, tech stack, roadmap, team</span></a>
        <a class="week-card" href="FINORA/app/index.html"><span class="week-name">Live app</span><span class="week-info">Try the working finance manager</span></a>
        <a class="week-card" href="FINORA/proposal/"><span class="week-name">Proposal</span><span class="week-info">Video, PDF slides, team, features, wireframes, timeline</span></a>
        <a class="week-card" href="FINORA_Personal_Finance_Presentation.pdf" target="_blank" rel="noopener"><span class="week-name">Slides (PDF)</span><span class="week-info">Open the presentation in a new tab</span></a>
      </div>
      <h3>Presentation slides</h3>
      <div class="presentation-embed">
        <iframe src="FINORA_Personal_Finance_Presentation.pdf" title="Group Presentation slides" loading="lazy"></iframe>
      </div>
    </section>
EOF

for w in $(seq 1 $LAST_WEEK); do
  [ "$(count "week$w-*/*.html")" -gt 0 ] || continue

  # ---- Level 2: Monday / Friday boxes ----
  echo "    <section class=\"view\" id=\"week-$w\" hidden>"
  echo "      <button class=\"back-btn\" data-target=\"view-weeks\">← All weeks</button>"
  echo "      <h2>Week $w</h2>"
  echo "      <div class=\"week-grid\">"
  for p in 1 2; do
    case $p in 1) day="Monday"; slug="mon" ;; 2) day="Friday"; slug="fri" ;; esac
    n=$(count "week$w-$p/*.html")
    if [ "$n" -gt 0 ]; then
      echo "        <button class=\"week-card\" data-target=\"week-$w-$slug\"><span class=\"week-name\">$day</span><span class=\"week-info\">$n assignments</span></button>"
    else
      echo "        <button class=\"week-card empty\" disabled><span class=\"week-name\">$day</span><span class=\"week-info\">Coming soon</span></button>"
    fi
  done
  echo "      </div>"
  echo "    </section>"

  # ---- Level 3: homework boxes for each day ----
  for p in 1 2; do
    d="week$w-$p"
    [ "$(count "$d/*.html")" -gt 0 ] || continue
    case $p in 1) day="Monday"; slug="mon" ;; 2) day="Friday"; slug="fri" ;; esac
    echo "    <section class=\"view\" id=\"week-$w-$slug\" hidden>"
    echo "      <button class=\"back-btn\" data-target=\"week-$w\">← Week $w</button>"
    echo "      <h2>Week $w · $day</h2>"
    for kind in task topic; do
      case $kind in task) K="Task" ;; topic) K="Topic" ;; esac
      [ "$(count "$d/$kind-*.html")" -gt 0 ] || continue
      echo "      <h3>${K}s</h3>"
      echo "      <div class=\"box-grid\">"
      for i in $(seq 1 30); do
        f="$d/$kind-$i.html"
        [ -f "$f" ] && echo "        <a class=\"box\" href=\"$f\" data-src=\"$f\">$K $i</a>"
      done
      echo "      </div>"
    done
    echo "    </section>"
  done
done

cat <<'EOF'
  </main>

  <div id="preview-area" role="dialog" aria-modal="true" aria-label="Homework preview" hidden>
    <div class="preview-bar">
      <a id="open-link" href="#" target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>
      <button id="close-btn">Close</button>
    </div>
    <iframe id="preview-frame" title="Homework preview"></iframe>
  </div>

  <footer>
    <p>&copy; 2026 Ankhaa</p>
  </footer>
  <script src="script.js" defer></script>
</body>
</html>
EOF
} > index.html

echo "index.html rebuilt"
