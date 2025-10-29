//rem converter
function remToPx(rem) {
    return rem * parseFloat(getComputedStyle(document.documentElement).fontSize);
}

//Sidebar
const sidebar = document.querySelector('.sidebar');
const btnOpen = document.querySelector('.fa-angle-right');
const btnClose = document.querySelector('.fa-angle-left');
const logo = document.querySelector('.sidebar .sidebarHead .logo');
const Content = document.querySelector('.mainCont');

// Helper functions
function collapseSidebar() {
    sidebar.classList.add('collapsed');
    btnClose.style.display = 'none';
    btnOpen.style.display = 'block';
    logo.style.opacity = '0';
    Content.style.marginLeft = '5rem';
    localStorage.setItem('sidebarState', 'collapsed');
}

function expandSidebar() {
    sidebar.classList.remove('collapsed');
    btnOpen.style.display = 'none';
    btnClose.style.display = 'block';
    logo.style.opacity = '1';
    Content.style.marginLeft = '21rem';
    localStorage.setItem('sidebarState', 'expanded');
}

// Button listeners
btnClose.addEventListener('click', collapseSidebar);
btnOpen.addEventListener('click', expandSidebar);

// On load — restore previous state or auto-collapse on mobile
function initializeSidebar() {
    const savedState = localStorage.getItem('sidebarState');

    if (window.innerWidth < 800) {
        collapseSidebar();
    } else if (savedState === 'collapsed') {
        collapseSidebar();
    } else {
        expandSidebar();
    }
}

// Handle resizing — adapt in real time
window.addEventListener('resize', () => {
    if (window.innerWidth < 800) {
        collapseSidebar();
    } else {
        const savedState = localStorage.getItem('sidebarState');
        if (savedState === 'expanded') expandSidebar();
    }
});

// Initialize on load
initializeSidebar();
