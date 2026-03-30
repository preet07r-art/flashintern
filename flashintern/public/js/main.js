/* 
===================================================
   FlashIntern Main JS
   Handles common UI interactions & mocked API utils
=================================================== 
*/

document.addEventListener('DOMContentLoaded', () => {
    console.log('FlashIntern Frontend Ready');
    
    // Auto-active state for bottom nav based on current URL
    const updateActiveNav = () => {
        const path = window.location.pathname;
        const navItems = document.querySelectorAll('.bottom-nav .nav-item');
        
        navItems.forEach(item => {
            const href = item.getAttribute('href');
            if (href && path.includes(href)) {
                navItems.forEach(n => n.classList.remove('active'));
                item.classList.add('active');
            }
        });
    }
    
    updateActiveNav();
});

// Mock Auth functions (for frontend-only flow)
const Auth = {
    login: (email, type) => {
        localStorage.setItem('flashInternUser', JSON.stringify({ email, type }));
        if(type === 'worker') {
            window.location.href = 'dashboard.html';
        } else {
            window.location.href = 'poster-dashboard.html';
        }
    },
    logout: () => {
        localStorage.removeItem('flashInternUser');
        window.location.href = '../index.html';
    },
    getUser: () => {
        const u = localStorage.getItem('flashInternUser');
        return u ? JSON.parse(u) : null;
    }
};

// Generic Fetch Wrapper
const apiFetch = async (endpoint, options = {}) => {
    // In frontend-only mode, we can mock responses here or actually call Express backend when it's ready.
    console.log(`API Call to ${endpoint}`, options);
    // return fetch(endpoint, options).then(res => res.json());
    return { success: true, dummyData: [] };
};
