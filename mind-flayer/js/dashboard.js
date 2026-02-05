// Dashboard JavaScript

// Mock data
const mockRecentAnalyses = [
    { id: 1, title: 'Q4 Marketing Strategy', time: '2 hours ago', icon: 'fa-briefcase' },
    { id: 2, title: 'API Performance Review', time: '5 hours ago', icon: 'fa-code' },
    { id: 3, title: 'User Research Analysis', time: '1 day ago', icon: 'fa-flask' },
    { id: 4, title: 'Competitive Landscape', time: '2 days ago', icon: 'fa-chart-line' },
    { id: 5, title: 'Product Roadmap Planning', time: '3 days ago', icon: 'fa-map' }
];

const mockRecentActivity = [
    { id: 1, title: 'Market Entry Strategy for Southeast Asia', type: 'Business Strategy', status: 'completed', time: '2 hours ago', icon: 'fa-briefcase' },
    { id: 2, title: 'Code Architecture Review - Payment Module', type: 'Code Review', status: 'completed', time: '1 day ago', icon: 'fa-code' },
    { id: 3, title: 'Research Paper Analysis - AI Ethics', type: 'Research', status: 'in-progress', time: '2 days ago', icon: 'fa-flask' }
];

// Notifications: load from localStorage or use mock data
const defaultNotifications = [
    { id: 1, type: 'analysis_complete', icon: 'fa-check-circle', iconColor: 'success', title: 'Analysis Complete', message: '"API Performance Review" has finished processing', time: '2 hours ago', unread: true, link: 'results.html?id=2' },
    { id: 2, type: 'agent_insight', icon: 'fa-lightbulb', iconColor: 'warning', title: 'New Insight Discovered', message: 'Critic agent identified 3 potential risks in your strategy', time: '5 hours ago', unread: true, link: 'results.html?id=1' },
    { id: 3, type: 'conflict', icon: 'fa-exclamation-triangle', iconColor: 'warning', title: 'Agent Disagreement', message: 'Strategist and Critic have conflicting recommendations', time: '1 day ago', unread: true, link: 'results.html?id=1' },
    { id: 4, type: 'feature', icon: 'fa-star', iconColor: 'purple', title: 'New Feature Available', message: 'Try our new Three.js agent network visualization', time: '2 days ago', unread: false, link: '#' },
    { id: 5, type: 'analysis_complete', icon: 'fa-check-circle', iconColor: 'success', title: 'Analysis Complete', message: '"User Research Analysis" is ready to view', time: '3 days ago', unread: false, link: 'results.html?id=3' }
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuthentication();
    loadUserData();
    loadNotifications();
    populateRecentAnalyses();
    populateRecentActivity();
    initializeEventListeners();
    updateNotificationBadge();
});

// Check if user is authenticated
function checkAuthentication() {
    const user = localStorage.getItem('mindflayer_user') || sessionStorage.getItem('mindflayer_user');
    if (!user) {
        window.location.href = 'index.html';
    }
}

// Load user data
function loadUserData() {
    const userStr = localStorage.getItem('mindflayer_user') || sessionStorage.getItem('mindflayer_user');
    if (userStr) {
        const user = JSON.parse(userStr);
        
        // Update nav user info
        document.getElementById('userName').textContent = user.name;
        document.getElementById('userAvatar').src = user.picture;
        
        // Update dropdown
        document.getElementById('dropdownName').textContent = user.name;
        document.getElementById('dropdownEmail').textContent = user.email;
        document.getElementById('dropdownAvatar').src = user.picture;
        
        // Update welcome message
        document.getElementById('welcomeName').textContent = user.name;
    }
}

// Populate recent analyses in sidebar
function populateRecentAnalyses() {
    const container = document.getElementById('recentAnalyses');
    container.innerHTML = mockRecentAnalyses.map(analysis => `
        <div class="recent-item" data-id="${analysis.id}">
            <div class="recent-item-title">${analysis.title}</div>
            <div class="recent-item-time">${analysis.time}</div>
        </div>
    `).join('');
    
    // Add click handlers
    document.querySelectorAll('.recent-item').forEach(item => {
        item.addEventListener('click', () => {
            const id = item.dataset.id;
            window.location.href = `analysis.html?id=${id}`;
        });
    });
}

// Populate recent activity
function populateRecentActivity() {
    const container = document.getElementById('activityList');
    container.innerHTML = mockRecentActivity.map(activity => `
        <div class="activity-item" data-id="${activity.id}">
            <div class="activity-left">
                <div class="activity-icon">
                    <i class="fas ${activity.icon}"></i>
                </div>
                <div class="activity-info">
                    <h4>${activity.title}</h4>
                    <div class="activity-meta">${activity.type} • ${activity.time}</div>
                </div>
            </div>
            <div class="activity-status ${activity.status}">
                ${activity.status === 'completed' ? 'Completed' : 'In Progress'}
            </div>
        </div>
    `).join('');
    
    // Add click handlers
    document.querySelectorAll('.activity-item').forEach(item => {
        item.addEventListener('click', () => {
            const id = item.dataset.id;
            window.location.href = `results.html?id=${id}`;
        });
    });
}

// Initialize event listeners
function initializeEventListeners() {
    // User profile dropdown
    const userProfile = document.getElementById('userProfile');
    const userDropdown = document.getElementById('userDropdown');
    
    if (userProfile && userDropdown) {
        userProfile.addEventListener('click', (e) => {
            e.stopPropagation();
            userDropdown.classList.toggle('active');
        });
        
        // Close dropdowns when clicking outside
        document.addEventListener('click', () => {
            userDropdown.classList.remove('active');
            closeNotifications();
        });
        
        userDropdown.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
    
    // Logout / Sign out button (dropdown)
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            userDropdown.classList.remove('active');
            handleLogout();
        });
    }
    
    // Sidebar toggle button
    const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    
    if (sidebarToggleBtn && sidebar) {
        sidebarToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleSidebar();
        });
        
        if (sidebarOverlay) {
            sidebarOverlay.addEventListener('click', () => {
                closeSidebar();
            });
        }
        
        // Close sidebar when clicking outside (on overlay)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && sidebar.classList.contains('active')) {
                closeSidebar();
            }
        });
    }
    
    // New analysis button
    const newAnalysisBtn = document.getElementById('newAnalysisBtn');
    if (newAnalysisBtn) {
        newAnalysisBtn.addEventListener('click', () => {
            window.location.href = 'analysis.html';
        });
    }
    
    // Quick start cards: Start Analysis and Try Demo (Code Review)
    document.querySelectorAll('.quick-start-card').forEach(card => {
        const template = card.dataset.template;
        const startBtn = card.querySelector('.card-btn[data-action="start"], .card-btn:not(.demo-btn):not(.secondary)');
        const demoBtn = card.querySelector('.demo-btn');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                window.location.href = `analysis.html?template=${template}`;
            });
        }
        if (demoBtn) {
            demoBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                window.location.href = 'demo.html?template=code';
            });
        }
    });
    
    // Notifications dropdown
    const notificationsBtn = document.getElementById('notificationsBtn');
    const notificationsDropdown = document.getElementById('notificationsDropdown');
    if (notificationsBtn && notificationsDropdown) {
        notificationsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleNotifications();
        });
        notificationsDropdown.addEventListener('click', (e) => e.stopPropagation());
    }
    document.addEventListener('click', () => {
        closeNotifications();
    });
    document.getElementById('markAllReadBtn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        markAllNotificationsRead();
    });
    
    // Settings button - open Settings modal
    const settingsBtn = document.getElementById('settingsBtn');
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            openSettingsModal();
        });
    }
    
    // Settings modal: close button, backdrop, ESC
    const settingsModalBackdrop = document.getElementById('settingsModalBackdrop');
    const settingsModalClose = document.getElementById('settingsModalClose');
    if (settingsModalBackdrop) {
        settingsModalBackdrop.addEventListener('click', (e) => {
            if (e.target === settingsModalBackdrop) {
                closeSettingsModal();
            }
        });
    }
    if (settingsModalClose) {
        settingsModalClose.addEventListener('click', closeSettingsModal);
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (document.getElementById('shortcutsModalBackdrop')?.classList.contains('active')) {
                closeShortcutsModal();
            } else if (settingsModalBackdrop?.classList.contains('active')) {
                closeSettingsModal();
            }
        }
    });
    
    // Settings tabs
    document.querySelectorAll('.settings-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            switchSettingsTab(tab.dataset.tab);
        });
    });
    
    // Settings save buttons
    document.querySelectorAll('.settings-save-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            saveSettings(tab);
        });
    });
    
    // Settings Cancel buttons (any Cancel in modal closes it)
    document.getElementById('settingsModal')?.addEventListener('click', (e) => {
        if (e.target.closest('.settings-panel-actions .btn-secondary') && !e.target.closest('.settings-save-btn')) {
            closeSettingsModal();
        }
    });
    
    // Appearance: live theme/color changes
    document.getElementById('appearanceDarkMode')?.addEventListener('change', (e) => {
        applyTheme(e.target.checked ? 'dark' : 'light');
    });
    document.querySelectorAll('input[name="colorScheme"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            applyColorScheme(e.target.value);
        });
    });
    document.getElementById('appearanceFontSize')?.addEventListener('input', (e) => {
        const labels = ['Small', 'Medium', 'Large'];
        const idx = parseInt(e.target.value, 10);
        document.getElementById('fontSizeLabel').textContent = labels[idx];
        e.target.setAttribute('aria-valuetext', labels[idx]);
    });
    
    // Profile avatar upload
    document.getElementById('profileAvatarBtn')?.addEventListener('click', () => {
        document.getElementById('profileAvatarInput').click();
    });
    document.getElementById('profileAvatarInput')?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                const img = document.getElementById('profileAvatarImg');
                if (img) {
                    img.src = ev.target.result;
                    img.style.display = 'block';
                }
            };
            reader.readAsDataURL(file);
        }
        e.target.value = '';
    });
    
    // Privacy: Sign out all other devices, Download data, Delete account
    document.getElementById('signOutAllDevicesBtn')?.addEventListener('click', () => {
        showToast('Signed out from all other devices', 'success');
    });
    document.getElementById('downloadDataBtn')?.addEventListener('click', () => {
        showToast('Preparing your data download...', 'info');
    });
    document.getElementById('deleteAccountBtn')?.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            handleLogout();
        }
    });
    
    // Help: Keyboard shortcuts
    document.getElementById('keyboardShortcutsBtn')?.addEventListener('click', () => {
        closeSettingsModal();
        openShortcutsModal();
    });
    document.getElementById('shortcutsModalClose')?.addEventListener('click', closeShortcutsModal);
    document.getElementById('shortcutsModalBackdrop')?.addEventListener('click', (e) => {
        if (e.target.id === 'shortcutsModalBackdrop') closeShortcutsModal();
    });
    
}

// --- Sidebar ---
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    if (!sidebar || !sidebarOverlay) return;
    sidebar.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
    sidebarOverlay.setAttribute('aria-hidden', sidebar.classList.contains('active') ? 'false' : 'true');
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    if (sidebar) sidebar.classList.remove('active');
    if (sidebarOverlay) {
        sidebarOverlay.classList.remove('active');
        sidebarOverlay.setAttribute('aria-hidden', 'true');
    }
}

// --- Settings Modal ---
function openSettingsModal() {
    const backdrop = document.getElementById('settingsModalBackdrop');
    const modal = document.getElementById('settingsModal');
    if (!backdrop || !modal) return;
    loadSettings();
    loadProfileFromUser();
    backdrop.classList.add('active');
    backdrop.setAttribute('aria-hidden', 'false');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeSettingsModal() {
    const backdrop = document.getElementById('settingsModalBackdrop');
    const modal = document.getElementById('settingsModal');
    if (!backdrop || !modal) return;
    backdrop.classList.remove('active');
    backdrop.setAttribute('aria-hidden', 'true');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

function switchSettingsTab(tabName) {
    document.querySelectorAll('.settings-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.tab === tabName);
        t.setAttribute('aria-selected', t.dataset.tab === tabName);
    });
    document.querySelectorAll('.settings-panel').forEach(p => {
        p.classList.toggle('active', p.dataset.panel === tabName);
    });
}

function loadProfileFromUser() {
    const userStr = localStorage.getItem('mindflayer_user') || sessionStorage.getItem('mindflayer_user');
    if (userStr) {
        const user = JSON.parse(userStr);
        const nameEl = document.getElementById('profileDisplayName');
        const emailEl = document.getElementById('profileEmail');
        const avatarImg = document.getElementById('profileAvatarImg');
        if (nameEl) nameEl.value = user.name || '';
        if (emailEl) emailEl.value = user.email || '';
        if (avatarImg && user.picture) {
            avatarImg.src = user.picture;
            avatarImg.style.display = 'block';
        }
    }
    const saved = getStoredSettings();
    if (saved.profile) {
        const bio = document.getElementById('profileBio');
        const job = document.getElementById('profileJobTitle');
        if (bio) bio.value = saved.profile.bio || '';
        if (job) job.value = saved.profile.jobTitle || '';
    }
}

function getStoredSettings() {
    try {
        const raw = localStorage.getItem('mindflayer_settings');
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

function saveStoredSettings(settings) {
    localStorage.setItem('mindflayer_settings', JSON.stringify(settings));
}

function loadSettings() {
    const s = getStoredSettings();
    // Profile
    if (s.profile) {
        const name = document.getElementById('profileDisplayName');
        const bio = document.getElementById('profileBio');
        const job = document.getElementById('profileJobTitle');
        if (name) name.value = s.profile.name || name.value;
        if (bio) bio.value = s.profile.bio || '';
        if (job) job.value = s.profile.jobTitle || '';
    }
    // Appearance
    if (s.appearance) {
        const dark = document.getElementById('appearanceDarkMode');
        const fontSize = document.getElementById('appearanceFontSize');
        const reduceAnim = document.getElementById('appearanceReduceAnimations');
        const compact = document.getElementById('appearanceCompactView');
        if (dark) dark.checked = s.appearance.theme !== 'light';
        document.querySelectorAll('input[name="colorScheme"]').forEach(r => {
            r.checked = r.value === (s.appearance.colorScheme || 'purple-pink');
        });
        if (fontSize) {
            const v = { small: 0, medium: 1, large: 2 }[s.appearance.fontSize] ?? 1;
            fontSize.value = v;
            document.getElementById('fontSizeLabel').textContent = ['Small', 'Medium', 'Large'][v];
        }
        if (reduceAnim) reduceAnim.checked = !!s.appearance.reduceAnimations;
        if (compact) compact.checked = !!s.appearance.compactView;
    }
    // Agents
    if (s.agents) {
        const team = document.getElementById('agentDefaultTeam');
        if (team) team.value = s.agents.defaultTeam || 'standard';
        document.querySelectorAll('input[name="responseStyle"]').forEach(r => {
            r.checked = r.value === (s.agents.responseStyle || 'detailed');
        });
        const debate = document.getElementById('agentDebateMode');
        const conf = document.getElementById('agentShowConfidence');
        const src = document.getElementById('agentShowSources');
        if (debate) debate.checked = s.agents.debateMode !== false;
        if (conf) conf.checked = s.agents.showConfidence !== false;
        if (src) src.checked = s.agents.showSources !== false;
        (s.agents.activeAgents || ['researcher', 'analyst', 'strategist', 'critic', 'synthesizer']).forEach(id => {
            const cb = document.querySelector(`input[name="activeAgent"][value="${id}"]`);
            if (cb) cb.checked = true;
        });
    }
    // Notifications
    if (s.notifications) {
        const el = (id) => document.getElementById(id);
        if (el('notifEmailAnalysis')) el('notifEmailAnalysis').checked = s.notifications.emailAnalysisComplete !== false;
        if (el('notifEmailFeatures')) el('notifEmailFeatures').checked = s.notifications.emailNewFeatures !== false;
        if (el('notifEmailWeekly')) el('notifEmailWeekly').checked = !!s.notifications.emailWeeklySummary;
        if (el('notifEmailMarketing')) el('notifEmailMarketing').checked = !!s.notifications.emailMarketing;
        if (el('notifInAppInsights')) el('notifInAppInsights').checked = s.notifications.inAppInsights !== false;
        if (el('notifInAppConflicts')) el('notifInAppConflicts').checked = s.notifications.inAppConflicts !== false;
        if (el('notifInAppUpdates')) el('notifInAppUpdates').checked = !!s.notifications.inAppUpdates;
        if (el('notifSound')) el('notifSound').checked = s.notifications.sound !== false;
    }
    // Privacy
    if (s.privacy) {
        document.querySelectorAll('input[name="analysisVisibility"]').forEach(r => {
            r.checked = r.value === (s.privacy.analysisVisibility || 'private');
        });
    }
}

function saveSettings(tabName) {
    const s = getStoredSettings();
    if (tabName === 'profile') {
        s.profile = {
            name: document.getElementById('profileDisplayName')?.value || '',
            email: document.getElementById('profileEmail')?.value || '',
            bio: document.getElementById('profileBio')?.value || '',
            jobTitle: document.getElementById('profileJobTitle')?.value || ''
        };
        const img = document.getElementById('profileAvatarImg');
        if (img?.src && img.src.startsWith('data:')) {
            s.profile.avatarDataUrl = img.src;
        }
    } else if (tabName === 'appearance') {
        const fontSizeLabels = ['small', 'medium', 'large'];
        s.appearance = {
            theme: document.getElementById('appearanceDarkMode')?.checked ? 'dark' : 'light',
            colorScheme: document.querySelector('input[name="colorScheme"]:checked')?.value || 'purple-pink',
            fontSize: fontSizeLabels[parseInt(document.getElementById('appearanceFontSize')?.value || 1, 10)],
            reduceAnimations: document.getElementById('appearanceReduceAnimations')?.checked || false,
            compactView: document.getElementById('appearanceCompactView')?.checked || false
        };
        applyTheme(s.appearance.theme);
        applyColorScheme(s.appearance.colorScheme);
    } else if (tabName === 'agents') {
        s.agents = {
            defaultTeam: document.getElementById('agentDefaultTeam')?.value || 'standard',
            responseStyle: document.querySelector('input[name="responseStyle"]:checked')?.value || 'detailed',
            debateMode: document.getElementById('agentDebateMode')?.checked !== false,
            showConfidence: document.getElementById('agentShowConfidence')?.checked !== false,
            showSources: document.getElementById('agentShowSources')?.checked !== false,
            activeAgents: Array.from(document.querySelectorAll('input[name="activeAgent"]:checked')).map(cb => cb.value)
        };
    } else if (tabName === 'notifications') {
        const el = (id) => document.getElementById(id);
        s.notifications = {
            emailAnalysisComplete: el('notifEmailAnalysis')?.checked !== false,
            emailNewFeatures: el('notifEmailFeatures')?.checked !== false,
            emailWeeklySummary: !!el('notifEmailWeekly')?.checked,
            emailMarketing: !!el('notifEmailMarketing')?.checked,
            inAppInsights: el('notifInAppInsights')?.checked !== false,
            inAppConflicts: el('notifInAppConflicts')?.checked !== false,
            inAppUpdates: !!el('notifInAppUpdates')?.checked,
            sound: el('notifSound')?.checked !== false
        };
    } else if (tabName === 'privacy') {
        s.privacy = {
            analysisVisibility: document.querySelector('input[name="analysisVisibility"]:checked')?.value || 'private'
        };
    }
    saveStoredSettings(s);
    const btn = document.querySelector(`.settings-save-btn[data-tab="${tabName}"]`);
    if (btn) {
        const text = btn.querySelector('.btn-text');
        const loading = btn.querySelector('.btn-loading');
        if (text) text.hidden = true;
        if (loading) loading.hidden = false;
        btn.disabled = true;
        setTimeout(() => {
            if (text) text.hidden = false;
            if (loading) loading.hidden = true;
            btn.disabled = false;
            showToast('Settings saved', 'success');
        }, 600);
    }
}

function applyTheme(theme) {
    document.documentElement.classList.toggle('theme-light', theme === 'light');
    document.documentElement.classList.toggle('theme-dark', theme === 'dark');
}

function applyColorScheme(scheme) {
    document.documentElement.setAttribute('data-color-scheme', scheme || 'purple-pink');
}

// Load saved theme on page load
(function applySavedTheme() {
    const s = getStoredSettings();
    if (s.appearance) {
        applyTheme(s.appearance.theme || 'dark');
        applyColorScheme(s.appearance.colorScheme || 'purple-pink');
    }
})();

// Keyboard shortcut: Ctrl+, to open settings
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === ',') {
        e.preventDefault();
        if (!document.getElementById('settingsModalBackdrop')?.classList.contains('active')) {
            openSettingsModal();
        }
    }
});

// --- Shortcuts Modal ---
function openShortcutsModal() {
    document.getElementById('shortcutsModalBackdrop')?.classList.add('active');
    document.getElementById('shortcutsModalBackdrop')?.setAttribute('aria-hidden', 'false');
}

function closeShortcutsModal() {
    document.getElementById('shortcutsModalBackdrop')?.classList.remove('active');
    document.getElementById('shortcutsModalBackdrop')?.setAttribute('aria-hidden', 'true');
}

// --- Notifications ---
const NOTIFICATIONS_STORAGE_KEY = 'mindflayer_notifications';

function getNotifications() {
    try {
        const raw = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
        if (raw) {
            const data = JSON.parse(raw);
            return Array.isArray(data) ? data : defaultNotifications;
        }
    } catch (_) {}
    return JSON.parse(JSON.stringify(defaultNotifications));
}

function saveNotifications(notifications) {
    localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(notifications));
}

function loadNotifications() {
    // Ensures state is in localStorage for badge
    const n = getNotifications();
    saveNotifications(n);
}

function updateNotificationBadge() {
    const notifications = getNotifications();
    const unreadCount = notifications.filter(n => n.unread).length;
    const badge = document.getElementById('notificationBadge');
    if (badge) {
        badge.textContent = unreadCount;
        badge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
}

function populateNotifications() {
    const list = document.getElementById('notificationsList');
    if (!list) return;
    const notifications = getNotifications();
    list.innerHTML = notifications.map(n => `
        <button type="button" class="notification-item ${n.unread ? 'unread' : ''}" data-id="${n.id}" data-link="${n.link || '#'}">
            <div class="notification-icon-wrap ${n.iconColor || 'purple'}">
                <i class="fas ${n.icon}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${n.title}</div>
                <div class="notification-message">${n.message}</div>
                <div class="notification-time">${n.time}</div>
            </div>
            <span class="notification-dot" aria-hidden="true"></span>
        </button>
    `).join('');
    list.querySelectorAll('.notification-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id, 10);
            const link = btn.dataset.link || '#';
            const notifications = getNotifications();
            const idx = notifications.findIndex(n => n.id === id);
            if (idx !== -1) {
                notifications[idx].unread = false;
                saveNotifications(notifications);
                updateNotificationBadge();
                populateNotifications();
            }
            closeNotifications();
            if (link && link !== '#') window.location.href = link;
        });
    });
}

function toggleNotifications() {
    const dropdown = document.getElementById('notificationsDropdown');
    const btn = document.getElementById('notificationsBtn');
    if (!dropdown || !btn) return;
    const isOpen = dropdown.classList.toggle('active');
    btn.setAttribute('aria-expanded', isOpen);
    dropdown.setAttribute('aria-hidden', !isOpen);
    if (isOpen) populateNotifications();
}

function closeNotifications() {
    const dropdown = document.getElementById('notificationsDropdown');
    const btn = document.getElementById('notificationsBtn');
    if (dropdown) dropdown.classList.remove('active');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (dropdown) dropdown.setAttribute('aria-hidden', 'true');
}

function markAllNotificationsRead() {
    const notifications = getNotifications();
    let changed = false;
    notifications.forEach(n => {
        if (n.unread) { n.unread = false; changed = true; }
    });
    if (changed) {
        saveNotifications(notifications);
        updateNotificationBadge();
        populateNotifications();
        showToast('All notifications marked as read', 'success');
    }
}

// Handle logout
function handleLogout() {
    localStorage.removeItem('mindflayer_user');
    localStorage.removeItem('mindflayer_auth');
    sessionStorage.removeItem('mindflayer_user');
    sessionStorage.removeItem('mindflayer_auth');
    
    showToast('Logged out successfully', 'success');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Toast notification function
function showToast(message, type = 'info') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = '';
    switch(type) {
        case 'success':
            icon = '<i class="fas fa-check-circle"></i>';
            break;
        case 'error':
            icon = '<i class="fas fa-exclamation-circle"></i>';
            break;
        case 'warning':
            icon = '<i class="fas fa-exclamation-triangle"></i>';
            break;
        default:
            icon = '<i class="fas fa-info-circle"></i>';
    }
    
    toast.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.75rem;">
            ${icon}
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}
