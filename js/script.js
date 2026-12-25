const EMAIL = 'mahipriya1908@gmail.com';

const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer:fine)').matches;

/* ---------- Social links ---------- */
const ICONS = [
  // GitHub
  '<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M216.5 362.5c-66-8-112.5-55.5-112.5-117 0-25 9-52 24-70-6.5-16.5-5.5-51.5 2-66 20-2.5 47 8 63 22.5 19-6 39-9 63.5-9s44.5 3 62.5 8.5c15.5-14 43-24.5 63-22 7 13.5 8 48.5 1.5 65.5 16 19 24.5 44.5 24.5 70.5 0 61.5-46.5 108-113.5 116.5 17 11 28.5 35 28.5 62.5l0 52C323 491.5 335.5 500 350.5 494 441 459.5 512 369 512 257 512 115.5 397 0 255.5 0S0 115.5 0 257c0 111 70.5 203 165.5 237.5 13.5 5 26.5-4 26.5-17.5l0-40c-7 3-16 5-24 5-33 0-52.5-18-66.5-51.5-5.5-13.5-11.5-21.5-23-23-6-.5-8-3-8-6 0-6 10-10.5 20-10.5 14.5 0 27 9 40 27.5 10 14.5 20.5 21 33 21s20.5-4.5 32-16c8.5-8.5 15-16 21-21z"/></svg>',

  // LinkedIn
  '<svg viewBox="0 0 448 512" aria-hidden="true"><path d="M100.3 448l-92.9 0 0-299.1 92.9 0 0 299.1zM53.8 108.1C24.1 108.1 0 83.5 0 53.8 0 39.5 5.7 25.9 15.8 15.8s23.8-15.8 38-15.8 27.9 5.7 38 15.8 15.8 23.8 15.8 38c0 29.7-24.1 54.3-53.8 54.3zM447.9 448l-92.7 0 0-145.6c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7l0 148.1-92.8 0 0-299.1 89.1 0 0 40.8 1.3 0c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3l0 164.3-.1 0z"/></svg>',

  // AWS Builder Center
  '<svg viewBox="0 0 640 512" aria-hidden="true"><path d="M180.4 203c-.7 22.6 10.6 32.7 10.9 39-.1 1.3-.6 2.5-1.3 3.6s-1.7 2-2.8 2.6l-12.8 9c-1.7 1.2-3.6 1.8-5.6 1.9-.4 0-8.2 1.8-20.5-25.6-7.5 9.4-17 16.9-27.9 22s-22.7 7.7-34.7 7.5c-16.3 .9-60.4-9.2-58.1-56.2-1.6-38.3 34.1-62.1 70.9-60 7.1 0 21.6 .4 47 6.3l0-15.6c2.7-26.5-14.7-47-44.8-43.9-2.4 0-19.4-.5-45.8 10.1-7.4 3.4-8.3 2.8-10.8 2.8-7.4 0-4.4-21.5-2.9-24.2 5.2-6.4 35.9-18.4 65.9-18.2 20.1-1.8 40.1 4.4 55.7 17.3 6.3 7.1 11.2 15.4 14.2 24.4s4.2 18.5 3.5 28l0 69.3zM94 235.4c32.4-.5 46.2-20 49.3-30.5 2.5-10.1 2.1-16.4 2.1-27.4-9.7-2.3-23.6-4.9-39.6-4.9-15.2-1.1-42.8 5.6-41.7 32.3-1.2 16.8 11.1 31.4 30 30.5zm170.9 23.1c-7.9 .7-11.5-4.9-12.7-10.4L202.4 83.4c-1-2.8-1.6-5.6-1.9-8.6-.2-1.2 .1-2.4 .8-3.4s1.8-1.6 3-1.8c.2 0-2.1 0 22.2 0 8.8-.9 11.6 6 12.6 10.4L274.9 220.8 308.1 80c.5-3.2 2.9-11.1 12.8-10.2l17.2 0c2.2-.2 11.1-.5 12.7 10.4L384.1 222.7 421 80.1c.5-2.2 2.7-11.4 12.7-10.4l19.7 0c.9-.1 6.2-.8 5.3 8.6-.4 1.8 3.4-10.7-52.8 169.9-1.1 5.5-4.8 11.1-12.7 10.4l-18.7 0c-10.9 1.2-12.5-9.7-12.7-10.7l-33.2-137.1-32.8 137c-.2 1.1-1.7 11.9-12.7 10.7l-18.3 0 0 0zm273.5 5.6c-5.9 0-33.9-.3-57.4-12.3-2.3-1-4.3-2.6-5.7-4.8s-2.1-4.6-2.1-7.1l0-10.7c0-8.5 6.2-6.9 8.8-5.9 10 4.1 16.5 7.1 28.8 9.6 36.7 7.5 52.8-2.3 56.7-4.5 13.2-7.8 14.2-25.7 5.3-34.9-10.5-8.8-15.5-9.1-53.1-21-4.6-1.3-43.7-13.6-43.8-52.4-.6-28.2 25-56.2 69.5-56 12.7 0 46.4 4.1 55.6 15.6 1.4 2.1 2 4.6 1.9 7l0 10.1c0 4.4-1.6 6.7-4.9 6.7-7.7-.9-21.4-11.2-49.2-10.8-6.9-.4-39.9 .9-38.4 25-.4 19 26.6 26.1 29.7 26.9 36.5 11 48.6 12.8 63.1 29.6 17.1 22.2 7.9 48.3 4.3 55.4-19.1 37.5-68.4 34.4-69.3 34.4zm40.2 104.9c-70 51.7-171.7 79.2-258.5 79.2-117.1 .8-230.3-42.3-317.3-120.7-6.5-5.9-.8-14 7.2-9.5 96.5 55.2 205.7 84.2 316.9 84.1 83-.4 165.1-17.3 241.6-49.5 11.8-5 21.8 7.8 10.1 16.4zm29.2-33.3c-9-11.5-59.3-5.4-81.8-2.7-6.8 .8-7.9-5.1-1.8-9.5 40.1-28.2 105.9-20.1 113.4-10.6 7.5 9.5-2.1 75.4-39.6 106.9-5.8 4.9-11.3 2.3-8.7-4.1 8.4-21.3 27.4-68.5 18.4-80z"/></svg>'
];

const SOCIALS = [
  ['GitHub', 'github.com/MaMa1904', 'https://github.com/MaMa1904'],
  ['LinkedIn', 'Mahi Priya Boppudi', 'https://www.linkedin.com/in/mahi-priya-boppudi-584180297/'],
  ['AWS Builder Center', 'Mahi Priya', 'https://builder.aws.com/community/@mahi1921']
];

$('.soc-grid').innerHTML = SOCIALS.map(([name, handle, url], index) => `
  <a
    class="social-card glass mag"
    href="${url}"
    target="_blank"
    rel="noopener noreferrer"
    title="${name}"
    aria-label="${name}: ${handle} (opens in a new tab)"
  >
    <span class="face burst">${ICONS[index]}</span>
    <span><b>${name}</b><small>${handle}</small></span>
  </a>
`).join('');

/* ---------- Architecture diagrams ---------- */
const NW = 128;
const NH = 52;
const TONE = ['--a', '--c', '--b', '--d'];

function arch(spec) {
  const N = {};
  spec.nodes.forEach(n => { N[n.id] = n; });

  const zones = (spec.zones || []).map(z => `
    <rect class="zone" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="18"/>
    <text class="zl" x="${z.lx}" y="${z.ly}" text-anchor="${z.anchor || 'start'}">${z.t}</text>
  `).join('');

  const edges = spec.edges.map(e => {
    let d = e.d;

    if (!d) {
      const a = N[e.f];
      const b = N[e.t];
      const ay = a.y + NH / 2;
      const by = b.y + NH / 2;

      if (Math.abs(b.x - a.x) >= Math.abs(b.y - a.y)) {
        const right = b.x > a.x;
        const x1 = right ? a.x + NW : a.x;
        const x2 = right ? b.x : b.x + NW;
        const m = (x1 + x2) / 2;
        d = ay === by ? `M${x1} ${ay}H${x2}` : `M${x1} ${ay}H${m}V${by}H${x2}`;
      } else {
        const down = b.y > a.y;
        const y1 = down ? a.y + NH : a.y;
        const y2 = down ? b.y : b.y + NH;
        const ax = a.x + NW / 2;
        const bx = b.x + NW / 2;
        const m = (y1 + y2) / 2;
        d = ax === bx ? `M${ax} ${y1}V${y2}` : `M${ax} ${y1}V${m}H${bx}V${y2}`;
      }
    }

    return `
      <path class="ed" d="${d}" marker-end="url(#ah)"/>
      <path class="ef" d="${d}"/>
      ${e.l ? `<text class="el" x="${e.lx}" y="${e.ly}">${e.l}</text>` : ''}
    `;
  }).join('');

  const nodes = spec.nodes.map((n, i) => `
    <g>
      <rect class="nd" x="${n.x}" y="${n.y}" width="${NW}" height="${NH}" rx="12"/>
      <rect x="${n.x}" y="${n.y + 10}" width="4" height="${NH - 20}" rx="2" style="fill:var(${TONE[i % 4]})"/>
      <text class="nt" x="${n.x + 16}" y="${n.y + 22}">${n.t}</text>
      <text class="ns" x="${n.x + 16}" y="${n.y + 38}">${n.s}</text>
    </g>
  `).join('');

  return `
    <div class="arch">
      <svg viewBox="0 0 800 330" role="img" aria-label="${spec.label}">
        <defs>
          <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L10 5L0 10z" class="ahp"/>
          </marker>
        </defs>
        ${zones}${edges}${nodes}
      </svg>
    </div>
  `;
}

/* ---------- Project information ---------- */
const P = [
  {
    name: 'CloudPilot: self-healing infrastructure',
    tag: 'AWS, Terraform, Docker, CI/CD',
    text: 'A self-healing AWS platform that monitors application health, detects failures and triggers automated recovery. Terraform provisions VPC, EC2, RDS, IAM and security groups, and a GitHub Actions pipeline handles tests, builds, deployment and Bedrock-assisted incident analysis.',
    arch: {
      label: 'CloudPilot architecture: GitHub Actions deploys a Docker app to EC2 on AWS; CloudWatch alarms trigger EventBridge and Lambda to recover it.',
      zones: [{ x: 312, y: 104, w: 486, h: 214, t: 'AWS Cloud', lx: 786, ly: 122, anchor: 'end' }],
      nodes: [
        { id: 'dev', x: 10, y: 138, t: 'Developer', s: 'Pushes code' },
        { id: 'gha', x: 170, y: 138, t: 'GitHub Actions', s: 'Test, build, deploy' },
        { id: 'tf', x: 330, y: 34, t: 'Terraform', s: 'Provisions the VPC' },
        { id: 'ec2', x: 330, y: 138, t: 'EC2 + Docker', s: 'Application' },
        { id: 'rds', x: 490, y: 138, t: 'RDS', s: 'Database' },
        { id: 'cw', x: 330, y: 236, t: 'CloudWatch', s: 'Metrics and alarms' },
        { id: 'eb', x: 490, y: 236, t: 'EventBridge', s: 'Routes the alarm' },
        { id: 'lam', x: 650, y: 236, t: 'Lambda', s: 'Auto recovery' },
        { id: 'bed', x: 170, y: 236, t: 'Amazon Bedrock', s: 'Incident analysis' }
      ],
      edges: [
        { f: 'dev', t: 'gha' },
        { f: 'gha', t: 'ec2' },
        { f: 'gha', t: 'bed' },
        { d: 'M394 86V138', l: 'provisions', lx: 436, ly: 116 },
        { f: 'ec2', t: 'rds' },
        { d: 'M365 190V236', l: 'metrics', lx: 338, ly: 218 },
        { f: 'cw', t: 'eb' },
        { f: 'eb', t: 'lam' },
        { d: 'M714 236V213H425V190', l: 'restarts and fixes', lx: 570, ly: 207 }
      ]
    },
    url: 'https://github.com/MaMa1904/CloudPilot',
    link: 'View project on GitHub',
    showProjectLink: false
  },
  {
    name: 'Fun-Facts Generator',
    tag: 'AWS serverless',
    text: 'A serverless app that generates facts with Amazon Bedrock, using Lambda, API Gateway, DynamoDB and Amplify, with role-based IAM permissions.',
    arch: {
      label: 'Fun-Facts architecture: a user reaches the Amplify front end, which calls API Gateway and Lambda; Lambda uses Bedrock and DynamoDB.',
      zones: [{ x: 312, y: 20, w: 486, h: 298, t: 'Serverless backend', lx: 786, ly: 38, anchor: 'end' }],
      nodes: [
        { id: 'user', x: 10, y: 138, t: 'User', s: 'Web browser' },
        { id: 'amp', x: 170, y: 138, t: 'AWS Amplify', s: 'Hosts the front end' },
        { id: 'api', x: 330, y: 138, t: 'API Gateway', s: 'Receives requests' },
        { id: 'lam', x: 490, y: 138, t: 'Lambda', s: 'Runs the logic' },
        { id: 'bed', x: 650, y: 60, t: 'Amazon Bedrock', s: 'Generates the fact' },
        { id: 'ddb', x: 650, y: 216, t: 'DynamoDB', s: 'Stores the facts' },
        { id: 'iam', x: 490, y: 236, t: 'IAM roles', s: 'Least privilege' }
      ],
      edges: [
        { f: 'user', t: 'amp' },
        { f: 'amp', t: 'api' },
        { f: 'api', t: 'lam' },
        { d: 'M618 164H634V86H650' },
        { d: 'M618 164H634V242H650' },
        { f: 'iam', t: 'lam' }
      ]
    },
    url: 'https://github.com/MaMa1904/Fun-Facts',
    link: 'View project on GitHub',
    showProjectLink: true
  },
  {
    name: 'EPL: open source contribution',
    tag: 'Merged PR · Python, Kubernetes, multi-cloud',
    text: 'For the English Programming Language project, I built a Kubernetes manifest generator, added deployment commands for AWS, GCP and Azure, added health and Prometheus metrics endpoints, fixed a Python 3.13 issue and strengthened reliability with 34+ automated tests.',
    arch: {
      label: 'EPL contribution: a manifest generator deploys to AWS, GCP and Azure, and the services expose health and Prometheus metrics endpoints.',
      zones: [{ x: 312, y: 8, w: 164, h: 300, t: 'Cloud targets', lx: 394, ly: 26, anchor: 'middle' }],
      nodes: [
        { id: 'epl', x: 10, y: 138, t: 'EPL project', s: 'Python codebase' },
        { id: 'k8s', x: 170, y: 138, t: 'K8s manifests', s: 'Deployment, HPA…' },
        { id: 'aws', x: 330, y: 44, t: 'AWS', s: 'ECS and ECR' },
        { id: 'gcp', x: 330, y: 138, t: 'GCP', s: 'Cloud Run' },
        { id: 'az', x: 330, y: 232, t: 'Azure', s: 'Container Apps' },
        { id: 'obs', x: 490, y: 138, t: 'Observability', s: 'Health, metrics' },
        { id: 'prom', x: 650, y: 138, t: 'Prometheus', s: 'Scrapes metrics' },
        { id: 'test', x: 10, y: 242, t: 'Automated tests', s: '34+ tests' }
      ],
      edges: [
        { f: 'epl', t: 'k8s' },
        { f: 'test', t: 'epl' },
        { d: 'M298 164H314V70H330' },
        { f: 'k8s', t: 'gcp' },
        { d: 'M298 164H314V258H330' },
        { d: 'M458 70H474V164H490' },
        { f: 'gcp', t: 'obs' },
        { d: 'M458 258H474V164H490' },
        { f: 'obs', t: 'prom' }
      ]
    },
    url: 'https://github.com/abneeshsingh21/EPL/pull/17',
    link: 'View merged pull request #17',
    showProjectLink: true
  }
];

$('#grid').innerHTML = P.map((project, index) => `
  <article class="proj rv">
    <div class="card glass" data-i="${index}">
      <div class="info">
        <span class="tag">0${index + 1} · ${project.tag}</span>
        <h3>${project.name}</h3>
        <p>${project.text}</p>
        <button class="btn line mag open" type="button">Open full details ↗</button>
      </div>
      ${arch(project.arch)}
    </div>

    <div class="row">
      ${
        project.showProjectLink
          ? `<a class="btn line mag" href="${project.url}" target="_blank" rel="noopener noreferrer">${project.link}</a>`
          : ''
      }
      <a
        class="btn main mag burst"
        href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(project.url)}"
        target="_blank"
        rel="noopener noreferrer"
      >Share on LinkedIn ↗</a>
    </div>
  </article>
`).join('');

/* ---------- Project details dialog ---------- */
const dlg = $('#dlg');
let cur = null;

const move = fn =>
  document.startViewTransition && !calm
    ? document.startViewTransition(fn)
    : (fn(), null);

function route() {
  const match = location.hash.match(/^#project-(\d)$/);
  const index = match && P[match[1] - 1] ? match[1] - 1 : null;

  if (index === cur) return;

  const old = cur;
  const card = document.querySelector(`[data-i="${index ?? old}"]`);
  cur = index;

  if (!card && index !== null) return;

  if (card) card.style.viewTransitionName = 'proj';
  if (index === null) dlg.style.viewTransitionName = 'proj';

  const transition = move(() => {
    if (card) card.style.viewTransitionName = '';
    dlg.style.viewTransitionName = '';

    if (index === null) {
      if (dlg.open) dlg.close();
      return;
    }

    const project = P[index];

    dlg.innerHTML = `
      <button class="btn line" id="x" type="button">← Close</button>
      <h3 id="dt">${project.name}</h3>
      <p>${project.text}</p>

      <h4>Architecture</h4>
      ${arch(project.arch)}

      <div class="row">
        ${
          project.showProjectLink
            ? `<a class="btn main" href="${project.url}" target="_blank" rel="noopener noreferrer">${project.link} ↗</a>`
            : ''
        }
      </div>
    `;

    dlg.style.viewTransitionName = 'proj';

    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  });

  const done = () => {
    if (card) card.style.viewTransitionName = '';
    dlg.style.viewTransitionName = '';
  };

  transition ? transition.finished.finally(done) : done();
}

const shut = () => {
  history.replaceState(null, '', '#work');
  route();
};

dlg.addEventListener('cancel', event => {
  event.preventDefault();
  shut();
});

addEventListener('hashchange', route);

addEventListener('click', event => {
  const card = event.target.closest('.card');

  if (card) {
    location.hash = 'project-' + (+card.dataset.i + 1);
  }

  if (
    event.target.id === 'x' ||
    (
      event.target === dlg &&
      event.clientX &&
      (
        event.clientY < dlg.getBoundingClientRect().top ||
        event.clientX < dlg.getBoundingClientRect().left ||
        event.clientX > dlg.getBoundingClientRect().right
      )
    )
  ) {
    shut();
  }
});

/* ---------- Ripple and burst effects ---------- */
addEventListener('pointerdown', event => {
  const button = event.target.closest('.btn, nav a, .face');

  if (!button || calm) return;

  const rect = button.getBoundingClientRect();
  const ripple = document.createElement('i');

  ripple.className = 'rip';
  ripple.style.left = event.clientX - rect.left + 'px';
  ripple.style.top = event.clientY - rect.top + 'px';

  button.append(ripple);

  ripple.animate(
    [{ opacity: .3 }, { transform: 'scale(22)', opacity: 0 }],
    600
  ).onfinish = () => ripple.remove();

  if (button.matches('.burst')) {
    for (let k = 0; k < 14; k++) {
      const dot = document.createElement('i');
      const angle = k / 14 * 6.283;

      dot.className = 'spark';
      dot.style.background = `var(--${'abcd'[k % 4]})`;
      dot.style.left = event.clientX + 'px';
      dot.style.top = event.clientY + 'px';

      document.body.append(dot);

      dot.animate(
        [{ opacity: 1 }, {
          transform: `translate(${Math.cos(angle) * 60}px, ${Math.sin(angle) * 60}px) scale(0)`,
          opacity: 0
        }],
        { duration: 700, easing: 'cubic-bezier(.2,.8,.3,1)' }
      ).onfinish = () => dot.remove();
    }
  }
});

/* ---------- Profile tilt and magnetic hover ---------- */
if (fine && !calm) {
  const scene = $('#scene');

  addEventListener('pointermove', event => {
    scene.style.transform =
      `perspective(900px) rotateY(${(event.clientX / innerWidth - .5) * 7}deg) rotateX(${(.5 - event.clientY / innerHeight) * 5}deg)`;
  });

  // Sparkle trail: lots of small stars appear as the mouse moves, then drift down and fade
  let lastX = -99;
  let lastY = -99;
  let alive = 0;

  const spark = (x, y, size) => {
    if (alive > 160) return;
    alive++;

    const star = document.createElement('i');
    star.className = 'trail';
    star.style.left = x + 'px';
    star.style.top = y + 'px';
    star.style.width = star.style.height = size + 'px';
    star.style.background = `var(--${'abcd'[Math.floor(Math.random() * 4)]})`;
    document.body.append(star);

    star.animate(
      [
        { opacity: .95, transform: 'translate(-50%, -50%) scale(1) rotate(0deg)' },
        {
          opacity: 0,
          transform: `translate(calc(-50% + ${(Math.random() - .5) * 34}px), calc(-50% + ${12 + Math.random() * 26}px)) scale(.2) rotate(${Math.random() > .5 ? 120 : -120}deg)`
        }
      ],
      { duration: 700 + Math.random() * 500, easing: 'ease-out' }
    ).onfinish = () => {
      alive--;
      star.remove();
    };
  };

  addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;

    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    if (dx * dx + dy * dy < 64) return;

    lastX = event.clientX;
    lastY = event.clientY;

    // Three stars per step, with different sizes and positions
    spark(lastX, lastY, 8 + Math.random() * 8);
    spark(lastX + (Math.random() - .5) * 26, lastY + (Math.random() - .5) * 26, 5 + Math.random() * 6);
    spark(lastX + (Math.random() - .5) * 40, lastY + (Math.random() - .5) * 40, 4 + Math.random() * 5);
  });

  document.querySelectorAll('.mag, .card').forEach(element => {
    element.addEventListener('pointermove', event => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      element.style.setProperty('--x', x + 'px');
      element.style.setProperty('--y', y + 'px');

      if (!element.matches('.card')) {
        element.style.translate = `${(x / rect.width - .5) * 7}px ${(y / rect.height - .5) * 6}px`;
      }
    });

    element.addEventListener('pointerleave', () => {
      element.style.translate = '';
    });
  });
}

/* ---------- Theme switcher: Navy, Dark, Pastel ---------- */
const THEMES = ['navy', 'dark', 'pastel'];
const THEME_COLOR = { navy: '#0a1633', dark: '#0b0d14', pastel: '#f6f3ff' };
const themeButtons = document.querySelectorAll('[data-theme-set]');

function paintTheme(theme) {
  root.dataset.theme = theme;

  themeButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.themeSet === theme));
  });

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = THEME_COLOR[theme];
}

let startTheme = 'navy';

try {
  let saved = localStorage.getItem('theme');
  if (saved === 'light') saved = 'pastel';
  if (THEMES.includes(saved)) startTheme = saved;
} catch {}

paintTheme(startTheme);

themeButtons.forEach(button => {
  button.addEventListener('click', () => {
    const theme = button.dataset.themeSet;
    if (theme === root.dataset.theme) return;

    root.classList.add('theming');

    const transition = move(() => paintTheme(theme));
    const finish = () => root.classList.remove('theming');

    transition ? transition.finished.finally(finish) : finish();

    try {
      localStorage.setItem('theme', theme);
    } catch {}
  });
});

/* ---------- Education railway: click a station to ride there ---------- */
const rail = $('.rail');
const train = $('.train');
const stations = [...document.querySelectorAll('.station')];
let here = 0;
let rideTimer;

train.style.left = stations[0].dataset.x + '%';

function arrive(index) {
  rail.classList.remove('moving');
  stations.forEach((station, k) => station.classList.toggle('open', k === index));
}

function ride(index) {
  // Already there, or already riding there: don't restart or interrupt the ride
  if (index === here) {
    stations[index].classList.add('open');
    if (!rail.classList.contains('moving')) arrive(index);
    return;
  }

  clearTimeout(rideTimer);
  stations.forEach(station => station.classList.remove('open'));

  // The black info card shows straight away while the train rides over
  stations[index].classList.add('open');

  train.classList.toggle('back', index < here);
  here = index;
  train.style.left = stations[index].dataset.x + '%';

  if (calm) {
    arrive(index);
    return;
  }

  rail.classList.add('moving');
  rideTimer = setTimeout(() => arrive(index), 4100);
}

stations.forEach((station, index) => {
  // Mouse: the train rides over as soon as the cursor touches the yellow board
  station.addEventListener('mouseenter', () => ride(index));

  // Touch and keyboard: tap or press Enter on a station (also keyboard focus)
  station.addEventListener('focus', () => ride(index));

  station.addEventListener('click', event => {
    event.stopPropagation();
    ride(index);
  });
});

addEventListener('click', () => {
  stations.forEach(station => station.classList.remove('open'));
});

// Hide the info card when the mouse leaves the railway area
rail.addEventListener('mouseleave', () => {
  stations.forEach(station => station.classList.remove('open'));
});

/* ---------- Mobile menu ---------- */
const navBar = $('nav');
const menuButton = $('.menu-btn');

function setMenu(open) {
  navBar.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuButton.addEventListener('click', () => setMenu(!navBar.classList.contains('open')));
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => setMenu(false)));

/* ---------- Copy email ---------- */
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    $('#said').textContent = '✓ Email address copied: ' + EMAIL;
  } catch {
    $('#said').textContent = 'Email me at ' + EMAIL;
  }
};

/* ---------- Reveal sections and highlight the current one ---------- */
if ('IntersectionObserver' in window) {
  root.classList.add('js');

  const reveal = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        reveal.unobserve(entry.target);
      }
    }),
    { threshold: .05 }
  );

  document.querySelectorAll('.rv').forEach(section => reveal.observe(section));

  const links = document.querySelectorAll('.nav-links a');

  const spy = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          link.classList.toggle('on', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    }),
    { rootMargin: '-45% 0px -50% 0px' }
  );

  document.querySelectorAll('section[id]').forEach(section => spy.observe(section));
}

/* ---------- Scroll progress bar ---------- */
addEventListener('scroll', () => {
  const maxScroll = root.scrollHeight - innerHeight;
  const progress = maxScroll > 0 ? scrollY / maxScroll : 0;

  $('#bar').style.transform = `scaleX(${progress})`;
}, { passive: true });

route();
