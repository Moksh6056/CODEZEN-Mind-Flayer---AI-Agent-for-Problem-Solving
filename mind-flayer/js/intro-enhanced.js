/* ===================================
   ENHANCED INTRO SEQUENCE
   Eleven vs Vecna - 8 second timeline
   =================================== */

(function() {
    const INTRO_DURATION_MS = 8000;
    const phases = [
        { time: 0,    class: 'phase-grid' },
        { time: 1000, class: 'phase-eleven' },
        { time: 2000, class: 'phase-vecna' },
        { time: 3000, class: 'phase-beams' },
        { time: 5000, class: 'phase-clash' },
        { time: 6000, class: 'phase-logo' },
        { time: 7000, class: 'phase-out' }
    ];

    let introContainer;
    let mainContent;
    let phaseTimeouts = [];

    function clearAllTimeouts() {
        phaseTimeouts.forEach(t => clearTimeout(t));
        phaseTimeouts = [];
    }

    function hideIntro() {
        if (!introContainer) return;
        introContainer.classList.add('hidden');
        setTimeout(() => {
            introContainer.style.display = 'none';
            if (mainContent) mainContent.style.visibility = '';
        }, 1000);
        clearAllTimeouts();
    }

    function runPhase(index) {
        if (!introContainer || index >= phases.length) return;
        const { class: className } = phases[index];
        introContainer.classList.remove('phase-grid', 'phase-eleven', 'phase-vecna', 'phase-beams', 'phase-clash', 'phase-logo', 'phase-out');
        introContainer.classList.add(className);
    }

    function startTimeline() {
        if (!introContainer) return;
        introContainer.classList.add('phase-grid');
        phases.forEach((phase, index) => {
            if (phase.time <= 0) return;
            const t = setTimeout(() => runPhase(index), phase.time);
            phaseTimeouts.push(t);
        });
        const endT = setTimeout(hideIntro, INTRO_DURATION_MS);
        phaseTimeouts.push(endT);
    }

    function init() {
        introContainer = document.getElementById('intro-animation');
        mainContent = document.getElementById('main-content');
        if (!introContainer) return;

        const skipHint = document.createElement('p');
        skipHint.className = 'intro-skip-hint';
        skipHint.textContent = 'Click anywhere or press any key to skip';
        skipHint.setAttribute('aria-hidden', 'true');
        introContainer.appendChild(skipHint);

        introContainer.addEventListener('click', () => {
            hideIntro();
        });
        document.addEventListener('keydown', () => {
            if (introContainer && introContainer.classList.contains('active') && introContainer.style.display !== 'none') {
                hideIntro();
            }
        });

        startTimeline();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
