/* ===================================
   CODE ANALYSIS DEMO - WALKTHROUGH
   =================================== */

const demoMessages = [
    { agent: 'researcher', time: 0, message: 'Analyzing codebase structure... Found payment processing module with 847 lines of code.', insight: null },
    { agent: 'security', time: 2000, message: '⚠️ Security concern detected: SQL query on line 234 is vulnerable to injection attacks.', insight: 'SQL injection risk (line 234)' },
    { agent: 'performance', time: 4000, message: 'Performance bottleneck identified: Database calls inside loop could be optimized with batch processing.', insight: 'Batch DB queries recommended' },
    { agent: 'critic', time: 6000, message: 'Challenging the architecture: Current approach violates Single Responsibility Principle. Consider separating payment validation and processing.', insight: 'Refactor payment processor' },
    { agent: 'synthesizer', time: 8000, message: '📊 Analysis complete! Found 3 security issues, 2 performance improvements, and 1 architectural concern. Generating comprehensive report...', insight: null }
];

let currentStep = 1;
let demoPaused = false;
let demoSpeed = 1;
let messageTimeouts = [];
let progressInterval = null;

const steps = {
    intro: document.getElementById('stepIntro'),
    analysis: document.getElementById('stepAnalysis'),
    results: document.getElementById('stepResults'),
    complete: document.getElementById('stepComplete')
};

function clearAllTimeouts() {
    messageTimeouts.forEach(t => clearTimeout(t));
    messageTimeouts = [];
    if (progressInterval) clearInterval(progressInterval);
}

function showStep(stepName) {
    Object.keys(steps).forEach(key => {
        const el = steps[key];
        if (el) el.classList.remove('active');
    });
    const stepMap = { intro: 1, analysis: 2, results: 3, complete: 4 };
    currentStep = stepMap[stepName] || 1;
    const el = steps[stepName];
    if (el) el.classList.add('active');
    const numEl = document.getElementById('currentStepNum');
    if (numEl) numEl.textContent = currentStep;
    updateProgress();
}

function updateProgress() {
    const fill = document.getElementById('demoProgressFill');
    if (fill) fill.style.width = (currentStep / 4) * 100 + '%';
}

function addMessage(agent, text, className = '') {
    const stream = document.getElementById('conversationStream');
    if (!stream) return;
    const msg = document.createElement('div');
    msg.className = 'conversation-message ' + (className || agent);
    msg.innerHTML = '<div class="message-agent">' + agent.charAt(0).toUpperCase() + agent.slice(1) + '</div><div>' + text + '</div>';
    stream.appendChild(msg);
    stream.scrollTop = stream.scrollHeight;
}

function addInsight(text, isWarning = false) {
    const list = document.getElementById('insightsList');
    if (!list) return;
    const item = document.createElement('div');
    item.className = 'insight-item' + (isWarning ? ' warning' : '');
    item.textContent = text;
    list.appendChild(item);
    list.scrollTop = list.scrollHeight;
}

function setActiveAgent(agentName) {
    document.querySelectorAll('.agent-node').forEach(node => {
        node.classList.toggle('active', node.dataset.agent === agentName);
    });
}

function runMessages() {
    clearAllTimeouts();
    const stream = document.getElementById('conversationStream');
    const list = document.getElementById('insightsList');
    if (stream) stream.innerHTML = '';
    if (list) list.innerHTML = '';
    const baseTime = demoMessages.reduce((min, m) => Math.min(min, m.time), 0);
    const speed = demoSpeed;
    demoMessages.forEach((item, index) => {
        const t = setTimeout(() => {
            if (demoPaused) return;
            setActiveAgent(item.agent);
            addMessage(item.agent, item.message);
            if (item.insight) addInsight(item.insight, item.agent === 'security' || item.agent === 'critic');
        }, (item.time - baseTime) / speed);
        messageTimeouts.push(t);
    });
    const totalDuration = 10000 / speed;
    const goResultsT = setTimeout(() => {
        if (!demoPaused) showStep('results');
    }, totalDuration);
    messageTimeouts.push(goResultsT);
    progressInterval = setInterval(updateProgress, 200);
}

function startDemo() {
    showStep('analysis');
    runMessages();
}

function skipToResults() {
    clearAllTimeouts();
    showStep('results');
}

function exitDemo() {
    if (confirm('Exit demo and return to dashboard?')) {
        window.location.href = 'dashboard.html';
    }
}

function init() {
    document.getElementById('startDemoBtn')?.addEventListener('click', startDemo);
    document.getElementById('skipIntroBtn')?.addEventListener('click', () => showStep('results'));
    document.getElementById('demoPauseBtn')?.addEventListener('click', () => {
        demoPaused = !demoPaused;
        const btn = document.getElementById('demoPauseBtn');
        if (btn) {
            btn.innerHTML = demoPaused ? '<i class="fas fa-play"></i> Resume' : '<i class="fas fa-pause"></i> Pause';
        }
    });
    document.getElementById('demoSpeedBtn')?.addEventListener('click', () => {
        demoSpeed = demoSpeed === 1 ? 2 : 1;
        const btn = document.getElementById('demoSpeedBtn');
        if (btn) btn.textContent = 'Speed: ' + demoSpeed + 'x';
        if (steps.analysis?.classList.contains('active')) {
            runMessages();
        }
    });
    document.getElementById('demoSkipBtn')?.addEventListener('click', skipToResults);
    document.getElementById('demoExitBtn')?.addEventListener('click', exitDemo);
    document.getElementById('viewFullReportBtn')?.addEventListener('click', () => showStep('complete'));
    document.getElementById('startOwnAnalysisBtn')?.addEventListener('click', () => {
        window.location.href = 'analysis.html?template=code';
    });
    document.getElementById('replayDemoBtn')?.addEventListener('click', () => {
        showStep('intro');
    });
    updateProgress();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
