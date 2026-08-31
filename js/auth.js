// --- AUTH STATE ---
let currentUser = null; // null or { name, email, avatar, balance }

// --- AUTH FUNCTIONS ---

function initAuth() {
    // Check local storage or default to null
    const stored = localStorage.getItem('libri_user');
    if (stored) {
        currentUser = JSON.parse(stored);
        updateAuthUI();
    }
}

function login(email, password) {
    // Simulate API call
    if (email && password) {
        currentUser = {
            name: "Rohit Sharma",
            email: email,
            avatar: null, // Default
            balance: 15000.00,
            joined: new Date().toISOString()
        };
        saveUser();
        updateAuthUI();
        navigateTo('browse');
        showToast(`Welcome back, ${currentUser.name}!`);
        return true;
    }
    return false;
}

function signup(name, email, password) {
    if (name && email && password) {
        currentUser = {
            name: name,
            email: email,
            avatar: null,
            balance: 500.00, // Signup bonus
            joined: new Date().toISOString()
        };
        saveUser();
        updateAuthUI();
        navigateTo('browse');
        showToast(`Welcome to LibriConnect, ${currentUser.name}!`);
        return true;
    }
    return false;
}

function logout() {
    currentUser = null;
    localStorage.removeItem('libri_user');
    updateAuthUI();
    navigateTo('browse');
    showToast("Logged out successfully.");
}

function saveUser() {
    localStorage.setItem('libri_user', JSON.stringify(currentUser));
}

function updateProfilePicture(file) {
    if (user && file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            currentUser.avatar = e.target.result;
            saveUser();
            updateAuthUI();
            renderProfile(); // Re-render if on profile page
            showToast("Profile picture updated!");
        };
        reader.readAsDataURL(file);
    }
}

// --- UI UPDATES ---

function updateAuthUI() {
    const navProfile = document.getElementById('nav-profile-section');
    const navLogin = document.getElementById('nav-login-btn');

    if (currentUser) {
        navProfile.classList.remove('hidden');
        navLogin.classList.add('hidden');

        // Update avatars
        document.querySelectorAll('.user-avatar-img').forEach(img => {
            img.src = currentUser.avatar || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(currentUser.name) + '&background=random';
        });

        // Update Balance
        // Check if updateBalanceDisplay exists (it's in script.js)
        if (typeof updateBalanceDisplay === 'function') {
            userBalance = currentUser.balance; // Sync global balance variable
            updateBalanceDisplay();
        }
    } else {
        navProfile.classList.add('hidden');
        navLogin.classList.remove('hidden');
    }
}

// --- RENDERERS ---

function renderLogin() {
    const container = document.getElementById('app-root');
    container.innerHTML = `
        <div class="max-w-md mx-auto mt-10">
            <div class="bg-white p-8 rounded-2xl shadow-lg border border-stone-100 fade-in">
                <h2 class="text-2xl font-bold text-stone-800 mb-6 text-center">Welcome Back</h2>
                <form onsubmit="handleLogin(event)" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-stone-700 mb-1">Email Address</label>
                        <input type="email" id="login-email" required class="w-full p-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none transition">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-stone-700 mb-1">Password</label>
                        <input type="password" id="login-password" required class="w-full p-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none transition">
                    </div>
                    <button type="submit" class="w-full bg-amber-600 text-white font-bold py-3 rounded-xl hover:bg-amber-700 transition shadow-lg shadow-amber-600/20">
                        Sign In
                    </button>
                </form>
                <div class="mt-6 text-center text-sm text-stone-500">
                    Don't have an account? <span onclick="navigateTo('signup')" class="text-amber-600 font-bold cursor-pointer hover:underline">Sign Up</span>
                </div>
            </div>
        </div>
    `;
}

function renderSignup() {
    const container = document.getElementById('app-root');
    container.innerHTML = `
        <div class="max-w-md mx-auto mt-10">
            <div class="bg-white p-8 rounded-2xl shadow-lg border border-stone-100 fade-in">
                <h2 class="text-2xl font-bold text-stone-800 mb-6 text-center">Create Account</h2>
                <form onsubmit="handleSignup(event)" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
                        <input type="text" id="signup-name" required class="w-full p-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none transition">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-stone-700 mb-1">Email Address</label>
                        <input type="email" id="signup-email" required class="w-full p-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none transition">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-stone-700 mb-1">Password</label>
                        <input type="password" id="signup-password" required class="w-full p-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 outline-none transition">
                    </div>
                    <button type="submit" class="w-full bg-stone-900 text-white font-bold py-3 rounded-xl hover:bg-stone-800 transition shadow-lg">
                        Create Account
                    </button>
                </form>
                <div class="mt-6 text-center text-sm text-stone-500">
                    Already have an account? <span onclick="navigateTo('login')" class="text-amber-600 font-bold cursor-pointer hover:underline">Sign In</span>
                </div>
            </div>
        </div>
    `;
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    login(email, password);
}

function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    signup(name, email, password);
}
