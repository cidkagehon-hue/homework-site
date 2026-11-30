// Compiled from task-1.jsx ahead of time, so the browser does not need Babel.
"use strict";
const { useState } = React;
const SITE = 'https://cidkagehon-hue.github.io/homework-site/';
const REPO = 'https://github.com/cidkagehon-hue/homework-site';
const projects = [
    { id: 1, title: 'Book Search App', tech: ['JavaScript', 'API', 'CSS'],
        description: 'Searches the Open Library API and shows covers, authors and years as cards, with loading and error states.',
        github: REPO + '/tree/main/week7-2', demo: SITE + 'week7-2/task-1.html' },
    { id: 2, title: 'Shopping Cart', tech: ['React'],
        description: 'Product list and cart sidebar built with useState: add, remove, change quantity, live total.',
        github: REPO + '/tree/main/week12-1', demo: SITE + 'week12-1/task-1.html' },
    { id: 3, title: 'Weather Dashboard', tech: ['React', 'API'],
        description: 'Looks up any city with Open-Meteo using useEffect, with abortable requests and error handling.',
        github: REPO + '/tree/main/week12-2', demo: SITE + 'week12-2/task-1.html' },
    { id: 4, title: 'Color Palette', tech: ['JavaScript', 'CSS'],
        description: 'DOM practice: expand colors, add and remove boxes, save to localStorage and export a PNG.',
        github: REPO + '/tree/main/week4-2', demo: SITE + 'week4-2/task-1.html' },
    { id: 5, title: 'Student Registration', tech: ['JavaScript', 'CSS'],
        description: 'HTML5 form with real-time JavaScript validation, password confirmation and custom error messages.',
        github: REPO + '/tree/main/week8-2', demo: SITE + 'week8-2/task-1.html' },
];
const FILTERS = ['All', 'React', 'JavaScript', 'CSS', 'API'];
// One job: show one project (props only, no state)
function ProjectCard({ title, description, tech, github, demo }) {
    return (React.createElement("article", { className: "project" },
        React.createElement("h2", null, title),
        React.createElement("p", null, description),
        React.createElement("div", { className: "tags" }, tech.map((t) => React.createElement("span", { key: t, className: "tag" }, t))),
        React.createElement("div", { className: "links" },
            React.createElement("a", { href: github, target: "_blank", rel: "noopener noreferrer" }, "GitHub"),
            React.createElement("a", { href: demo, target: "_blank", rel: "noopener noreferrer" }, "Live demo"))));
}
// Renders the array; every item needs a stable key
function ProjectList({ items }) {
    if (items.length === 0)
        return React.createElement("p", { className: "muted" }, "No projects use this technology yet.");
    return (React.createElement("div", { className: "projects" }, items.map((p) => React.createElement(ProjectCard, { key: p.id, ...p }))));
}
// Child tells the parent what was picked through a callback prop
function FilterBar({ active, onChange }) {
    return (React.createElement("div", { className: "filters", role: "group", "aria-label": "Filter by technology" }, FILTERS.map((f) => (React.createElement("button", { key: f, "aria-pressed": active === f, onClick: () => onChange(f) }, f)))));
}
function App() {
    const [filter, setFilter] = useState('All');
    const visible = filter === 'All' ? projects : projects.filter((p) => p.tech.includes(filter));
    return (React.createElement(React.Fragment, null,
        React.createElement("h1", null, "Portfolio gallery"),
        React.createElement("p", { className: "sub" },
            "Projects from my Web Programming course. ",
            visible.length,
            " shown."),
        React.createElement(FilterBar, { active: filter, onChange: setFilter }),
        React.createElement(ProjectList, { items: visible })));
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
