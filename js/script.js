document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            const open = navLinks.classList.toggle('active');
            hamburger.classList.toggle('active', open);
            hamburger.setAttribute('aria-expanded', String(open));
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    // Fade in a backdrop behind the nav once the page scrolls
    const navbar = document.querySelector('.navbar');
    const onScroll = () => navbar && navbar.classList.toggle('scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Highlight the nav link for the section in view
    const navMap = new Map();
    document.querySelectorAll('.nav-links a[href^="#"]').forEach((a) => navMap.set(a.getAttribute('href').slice(1), a));
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navMap.forEach((a) => a.classList.remove('active'));
            const link = navMap.get(entry.target.id);
            if (link) link.classList.add('active');
        });
    }, { rootMargin: '-45% 0px -45% 0px' });
    document.querySelectorAll('section[id]').forEach((sec) => navObserver.observe(sec));

    // Keep the footer year current
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    // Background terminal that follows the section in view
    initSectionTerminal();

    // Smooth Scrolling (Optional fallback if CSS scroll-behavior fails)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

function initSectionTerminal() {
    const body = document.getElementById('bg-term-body');
    const title = document.getElementById('bg-term-title');
    if (!body || !title) return;

    // Each output line is a string (plain) or a list of [text, class] parts.
    const SCRIPTS = {
        home: {
            dir: '~',
            steps: [
                { cmd: 'whoami' },
                { out: [['koshish shrestha', 'c-hl'], ['  ·  ai/ml engineer', 'c-dim']] },
                { cmd: 'ls ~/' },
                { out: [['about/  skills/  experience/  projects/  publications/  education/  certifications/  contact/', 'c-path']] },
            ],
        },
        about: {
            dir: '~/about',
            steps: [
                { cmd: 'cat about.md' },
                { out: '# AI/ML Engineer' },
                { out: [['> production LLM systems · multi-agent architectures · event-driven ML pipelines', 'c-dim']] },
                { out: [['> domain: US healthcare AI', 'c-dim']] },
                { cmd: 'nec --verify koshish' },
                { out: [['✔ ', 'c-ok'], ['Licensed Computer Engineer', 'c-out'], ['  ·  Nepal Engineering Council', 'c-dim']] },
            ],
        },
        skills: {
            dir: '~/skills',
            steps: [
                { cmd: 'pip list | grep -E "lang|torch|fastapi|mlflow|ragas"' },
                { out: 'langchain        0.3.x' },
                { out: 'langgraph        0.2.x' },
                { out: 'torch            2.x' },
                { out: 'fastapi          0.11x' },
                { out: 'mlflow           2.x' },
                { out: 'ragas            0.2.x' },
                { cmd: 'docker ps --format "{{.Names}}"' },
                { out: [['rag-api   agent-worker   rabbitmq   langfuse', 'c-path']] },
            ],
        },
        experience: {
            dir: '~/experience',
            steps: [
                { cmd: 'git log --oneline --author=koshish' },
                { out: [['a1f3c2e ', 'c-hl'], ['(HEAD) ', 'c-ok'], ['AI Engineer @ Maitri Services', 'c-out']] },
                { out: [['9c4d1b7 ', 'c-hl'], ['Machine Learning Engineer II @ GritFeat', 'c-out']] },
                { out: [['5e8a0f3 ', 'c-hl'], ['Associate ML Engineer @ GritFeat', 'c-out']] },
                { out: [['2b6c9d1 ', 'c-hl'], ['ML Fellow @ GritFeat', 'c-out']] },
                { cmd: 'cat impact.log' },
                { out: [['downtime     ', 'c-dim'], ['-40%', 'c-ok']] },
                { out: [['relevance    ', 'c-dim'], ['+30%', 'c-ok']] },
                { out: [['infer. cost  ', 'c-dim'], ['-25%', 'c-ok']] },
                { out: [['throughput   ', 'c-dim'], ['+40%', 'c-ok']] },
            ],
        },
        projects: {
            dir: '~/projects',
            steps: [
                { cmd: 'ls ~/projects' },
                { out: [['kaanunsathi/   nepali-news-classifier/', 'c-path']] },
                { cmd: 'curl -sI https://kaanun-sathi.vercel.app | head -1' },
                { out: [['HTTP/2 200', 'c-ok']] },
                { cmd: 'cat nepali-news-classifier/metrics.json' },
                { out: [['{ ', 'c-dim'], ['"accuracy"', 'c-hash'], [': ', 'c-dim'], ['0.9116', 'c-ok'], [' }', 'c-dim']] },
            ],
        },
        publications: {
            dir: '~/publications',
            steps: [
                { cmd: 'curl -s nepjol.info/kjse/78347 | jq .title' },
                { out: [['"Comparison Analysis of Nepali News Classifier"', 'c-hl']] },
                { cmd: 'python classify.py --model nepbert --text "..."' },
                { out: [['label: ', 'c-dim'], ['sports', 'c-ok'], ['   confidence: 0.94', 'c-dim']] },
            ],
        },
        education: {
            dir: '~/education',
            steps: [
                { cmd: 'cat education.yml' },
                { out: [['degree:     ', 'c-hash'], ['B.E. Computer Engineering', 'c-out']] },
                { out: [['college:    ', 'c-hash'], ['Kathmandu Engineering College', 'c-out']] },
                { out: [['university: ', 'c-hash'], ['Tribhuvan University', 'c-out']] },
                { out: [['aggregate:  ', 'c-hash'], ['81.27% (distinction)', 'c-ok']] },
            ],
        },
        certifications: {
            dir: '~/certs',
            steps: [
                { cmd: 'ls ~/certs' },
                { out: [['nec-license.pem          aws-cloud-practitioner.badge', 'c-path']] },
                { out: [['aws-genai-practitioner.badge   aws-ml-foundations.badge', 'c-path']] },
                { out: [['aws-genai-foundations.badge    datacamp-data-scientist.cert', 'c-path']] },
                { out: [['ibm-python-ds-ai.cert    deeplearningai-ml-specialization/', 'c-path']] },
                { cmd: 'ls ~/certs | wc -l' },
                { out: [['10', 'c-hl']] },
            ],
        },
        contact: {
            dir: '~/contact',
            steps: [
                { cmd: 'ping koshish' },
                { out: [['64 bytes from koshish: ', 'c-dim'], ['open to conversations', 'c-ok'], [' time=0.42ms', 'c-dim']] },
                { out: [['64 bytes from koshish: ', 'c-dim'], ['ai/ml · llm systems · mentoring', 'c-ok'], [' time=0.39ms', 'c-dim']] },
                { cmd: 'echo "let\'s build something"' },
                { out: [["let's build something", 'c-hl']] },
            ],
        },
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cursor = document.createElement('span');
    cursor.className = 'bg-cursor';
    let runId = 0;
    let current = null;

    function el(cls, text) {
        const s = document.createElement('span');
        if (cls) s.className = cls;
        s.textContent = text;
        return s;
    }

    function addLine() {
        const line = document.createElement('div');
        body.appendChild(line);
        const lineH = parseFloat(getComputedStyle(body).lineHeight) || 26;
        const maxLines = Math.max(6, Math.floor((body.parentElement.clientHeight - 150) / lineH));
        while (body.children.length > maxLines) body.removeChild(body.firstChild);
        return line;
    }

    function promptLine(dir) {
        const line = addLine();
        line.append(el('c-user', 'koshish@dev'), ':', el('c-path', dir), '$ ');
        return line;
    }

    function outLine(out) {
        const line = addLine();
        if (typeof out === 'string') line.append(el('c-out', out));
        else out.forEach(([text, cls]) => line.append(el(cls, text)));
    }

    // Resolves false if a newer run started (section changed) so the old run stops.
    function sleep(ms, id) {
        return new Promise((resolve) => {
            const tick = () => {
                if (id !== runId) return resolve(false);
                if (document.hidden) return setTimeout(tick, 400);
                setTimeout(() => resolve(id === runId), ms);
            };
            tick();
        });
    }

    async function play(key) {
        const id = ++runId;
        const script = SCRIPTS[key];
        title.textContent = `koshish@dev: ${script.dir}`;

        if (reducedMotion) {
            body.textContent = '';
            script.steps.forEach((st) => {
                if (st.cmd) promptLine(script.dir).append(el('c-out', st.cmd));
                else outLine(st.out);
            });
            promptLine(script.dir).append(cursor);
            return;
        }

        for (;;) {
            for (const st of script.steps) {
                if (st.cmd) {
                    const line = promptLine(script.dir);
                    const cmd = el('c-out', '');
                    line.append(cmd, cursor);
                    if (!(await sleep(500, id))) return;
                    for (const ch of st.cmd) {
                        cmd.textContent += ch;
                        if (!(await sleep(30 + Math.random() * 60, id))) return;
                    }
                    if (!(await sleep(300, id))) return;
                } else {
                    outLine(st.out);
                    if (!(await sleep(90, id))) return;
                }
            }
            promptLine(script.dir).append(cursor);
            if (!(await sleep(9000, id))) return;   // linger, then replay this section
            const cmd = el('c-out', '');
            cursor.before(cmd);
            for (const ch of 'clear') {
                cmd.textContent += ch;
                if (!(await sleep(80, id))) return;
            }
            if (!(await sleep(400, id))) return;
            body.textContent = '';
        }
    }

    // Pick the section crossing the middle of the viewport
    const sections = Object.keys(SCRIPTS).map((k) => document.getElementById(k)).filter(Boolean);
    let pending;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting || entry.target.id === current) return;
            clearTimeout(pending);
            pending = setTimeout(() => {         // debounce fast scrolling
                current = entry.target.id;
                play(current);
            }, 250);
        });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach((sec) => observer.observe(sec));

    current = 'home';
    play('home');
}
