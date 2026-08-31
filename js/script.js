// --- DATA ---
// Global state managed by auth.js for user
let activeTab = 'browse';
let currentRentBookId = null;
let currentReturnBookId = null;

// Checkout State
let checkoutStep = 1;
let checkoutPaymentMethod = 'upi';

// Expanded list of books
let books = [
    {
        id: 1,
        title: "The Midnight Library",
        author: "Matt Haig",
        cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400",
        owner: "Sarah J.",
        pricePerDay: 20,
        lateFeePerDay: 50,
        status: "available",
        category: "Fiction",
        communityId: 1
    },
    {
        id: 2,
        title: "Dune",
        author: "Frank Herbert",
        cover: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=400",
        owner: "Mike R.",
        pricePerDay: 30,
        lateFeePerDay: 80,
        status: "available",
        category: "Sci-Fi",
        communityId: 2
    },
    {
        id: 3,
        title: "Atomic Habits",
        author: "James Clear",
        cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400",
        owner: "Jessica L.",
        pricePerDay: 40,
        lateFeePerDay: 100,
        status: "rented",
        dueDate: new Date(Date.now() + 86400000 * 2).toISOString(),
        borrower: "CurrentUser",
        category: "Self-Help",
        communityId: 3
    },
    {
        id: 4,
        title: "Project Hail Mary",
        author: "Andy Weir",
        cover: "https://images.unsplash.com/photo-1614544048536-0d28caf77f41?auto=format&fit=crop&q=80&w=400",
        owner: "Dave B.",
        pricePerDay: 25,
        lateFeePerDay: 60,
        status: "available",
        category: "Sci-Fi",
        communityId: 2
    },
    {
        id: 5,
        title: "The White Tiger",
        author: "Aravind Adiga",
        cover: "https://images.unsplash.com/photo-1649174092283-9b936d5b0d5c?auto=format&fit=crop&q=80&w=400",
        owner: "Priya K.",
        pricePerDay: 22,
        lateFeePerDay: 55,
        status: "available",
        category: "Indian Fiction",
        communityId: 1
    },
    {
        id: 6,
        title: "Midnight's Children",
        author: "Salman Rushdie",
        cover: "https://images.unsplash.com/photo-1621295912440-207038e1a120?auto=format&fit=crop&q=80&w=400",
        owner: "Rajiv M.",
        pricePerDay: 35,
        lateFeePerDay: 90,
        status: "available",
        category: "Classic",
        communityId: 1
    },
    {
        id: 7,
        title: "Sapiens: A Brief History of Humankind",
        author: "Yuval Noah Harari",
        cover: "https://images.unsplash.com/photo-1594910842060-6058f4c0c1b7?auto=format&fit=crop&q=80&w=400",
        owner: "Neha S.",
        pricePerDay: 32,
        lateFeePerDay: 85,
        status: "available",
        category: "Non-Fiction",
        communityId: 3
    },
    {
        id: 8,
        title: "Educated",
        author: "Tara Westover",
        cover: "https://images.unsplash.com/photo-1601004890250-93c4a259c9d4?auto=format&fit=crop&q=80&w=400",
        owner: "Deepak L.",
        pricePerDay: 28,
        lateFeePerDay: 70,
        status: "available",
        category: "Biography",
        communityId: 3
    },
    {
        id: 9,
        title: "The God of Small Things",
        author: "Arundhati Roy",
        cover: "https://images.unsplash.com/photo-1599810847248-17a3a6c1e5d7?auto=format&fit=crop&q=80&w=400",
        owner: "Kavita G.",
        pricePerDay: 24,
        lateFeePerDay: 60,
        status: "available",
        category: "Indian Fiction",
        communityId: 1
    },
    {
        id: 10,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        cover: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&q=80&w=400",
        owner: "Sameer N.",
        pricePerDay: 20,
        lateFeePerDay: 50,
        status: "available",
        category: "Classic",
        communityId: 1
    },
    {
        id: 11,
        title: "Think and Grow Rich",
        author: "Napoleon Hill",
        cover: "https://images.unsplash.com/photo-1610411130325-17a42828b122?auto=format&fit=crop&q=80&w=400",
        owner: "Vivek T.",
        pricePerDay: 30,
        lateFeePerDay: 75,
        status: "available",
        category: "Self-Help",
        communityId: 3
    },
    {
        id: 12,
        title: "The Alchemist",
        author: "Paulo Coelho",
        cover: "https://images.unsplash.com/photo-1629992120017-74b88950d880?auto=format&fit=crop&q=80&w=400",
        owner: "Aditi B.",
        pricePerDay: 18,
        lateFeePerDay: 45,
        status: "available",
        category: "Fiction",
        communityId: 1
    },
];

let communities = [
    { id: 1, name: "Fiction Fanatics", members: 1240, desc: "For those who escape reality.", joined: false },
    { id: 2, name: "Sci-Fi & Fantasy Hub", members: 890, desc: "Rockets, magic, and everything in between.", joined: false },
    { id: 3, name: "Growth Mindset", members: 560, desc: "Books that make you better.", joined: false },
];

// --- CORE FUNCTIONS ---

function init() {
    initAuth(); // from auth.js
    navigateTo('browse');
    lucide.createIcons();
}

function navigateTo(tab) {
    activeTab = tab;
    updateNavStyles();

    const appRoot = document.getElementById('app-root');
    appRoot.classList.remove('fade-in');
    void appRoot.offsetWidth;
    appRoot.classList.add('fade-in');

    // Routing Logic
    if (tab === 'browse') renderBrowse();
    else if (tab === 'communities') renderCommunities();
    else if (tab === 'dashboard') {
        if (!currentUser) {
            showToast("Please login to view your dashboard", "error");
            navigateTo('login');
            return;
        }
        renderDashboard();
    }
    else if (tab === 'login') renderLogin();
    else if (tab === 'signup') renderSignup();
    else if (tab === 'profile') {
        if (!currentUser) {
            navigateTo('login');
            return;
        }
        renderProfile();
    }

    lucide.createIcons();
}

function updateNavStyles() {
    // Desktop Nav Active States
    ['browse', 'communities', 'dashboard'].forEach(t => {
        const btn = document.getElementById(`nav-${t}`);
        if (btn) {
            if (t === activeTab) {
                btn.className = "text-amber-700 font-bold transition hover:text-amber-600";
            } else {
                btn.className = "text-stone-500 transition hover:text-amber-600";
            }
        }
    });

    // Mobile
    ['browse', 'communities', 'dashboard'].forEach(t => {
        const icon = document.getElementById(`mob-nav-${t}`);
        if (icon) {
            if (t === activeTab) {
                icon.classList.remove('text-stone-400');
                icon.classList.add('text-amber-700');
            } else {
                icon.classList.add('text-stone-400');
                icon.classList.remove('text-amber-700');
            }
        }
    });
}

function updateBalanceDisplay() {
    const el = document.getElementById('user-balance-display');
    if (el && currentUser) {
        el.innerText = `₹${currentUser.balance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
}

function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    toast.innerText = msg;
    toast.className = `fixed bottom-20 md:bottom-8 right-4 md:right-8 px-6 py-4 rounded-xl shadow-2xl text-white font-medium z-50 transform transition-all duration-300 ${type === 'error' ? 'bg-red-600' : 'bg-stone-900'}`;

    toast.classList.remove('hidden', 'translate-y-10', 'opacity-0');

    setTimeout(() => {
        toast.classList.add('translate-y-10', 'opacity-0');
        setTimeout(() => toast.classList.add('hidden'), 300);
    }, 3000);
}

// --- RENDERERS ---

function renderBrowse() {
    const container = document.getElementById('app-root');
    let html = `
        <div class="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <div>
                <h1 class="text-3xl font-bold text-stone-800">Discover Books</h1>
                <p class="text-stone-500 mt-1">Rent from your local community.</p>
            </div>
            <div class="relative w-full md:w-auto">
                <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4"></i>
                <input type="text" placeholder="Search title, author..." class="w-full md:w-64 pl-10 pr-4 py-2 rounded-full border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50">
            </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    `;

    books.forEach(book => {
        const isRented = book.status === 'rented';
        let buttonHtml = '';

        if (isRented) {
            buttonHtml = `<span class="text-stone-400 text-sm font-medium italic">Unavailable</span>`;
        } else {
            // If logged out, render standard function, which will prompt login or open modal
            buttonHtml = `<button onclick="initiateRent(${book.id})" class="bg-stone-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors">Rent Now</button>`;
        }

        const overlay = isRented
            ? `<div class="absolute inset-0 bg-black/50 flex items-center justify-center"><span class="bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-medium">Currently Rented</span></div>`
            : ``;

        html += `
            <div class="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
                <div class="relative h-48 overflow-hidden bg-stone-100 group">
                    <img src="${book.cover}" alt="${book.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div class="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-emerald-700 flex items-center gap-1">
                        <i data-lucide="indian-rupee" class="w-3 h-3"></i> ${book.pricePerDay}₹/day
                    </div>
                    ${overlay}
                </div>
                <div class="p-4 flex flex-col flex-grow">
                    <div class="flex justify-between items-start mb-2">
                        <span class="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">${book.category}</span>
                        <div class="flex items-center text-stone-400 gap-1 text-xs">
                            <i data-lucide="alert-circle" class="w-3 h-3"></i> Late fee: ₹${book.lateFeePerDay}
                        </div>
                    </div>
                    <h3 class="font-bold text-stone-800 text-lg leading-tight mb-1">${book.title}</h3>
                    <p class="text-stone-500 text-sm mb-4">by ${book.author}</p>
                    <div class="mt-auto flex items-center justify-between pt-4 border-t border-stone-100">
                        <div class="flex items-center gap-2 text-xs text-stone-500">
                            <div class="w-5 h-5 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 font-bold">${book.owner.charAt(0)}</div>
                            ${book.owner}
                        </div>
                        ${buttonHtml}
                    </div>
                </div>
            </div>
        `;
    });

    html += `</div>`;
    container.innerHTML = html;
}

function renderCommunities() {
    const container = document.getElementById('app-root');
    let html = `
        <div class="text-center mb-10">
            <h1 class="text-3xl font-bold text-stone-800 mb-2">Book Communities</h1>
            <p class="text-stone-500 max-w-lg mx-auto">Join groups to find curated collections and discuss your favorite genres.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
    `;

    communities.forEach(c => {
        const btnClass = c.joined
            ? "bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-200"
            : "text-amber-600 border-amber-200 hover:bg-amber-50";
        const btnText = c.joined ? "Joined" : "Join";
        const btnIcon = c.joined ? `<i data-lucide="check" class="w-3 h-3"></i>` : ``;

        html += `
            <div class="bg-white p-6 rounded-2xl border border-stone-200 hover:border-amber-200 transition-colors group cursor-pointer relative">
                <div class="flex justify-between items-start mb-4">
                    <div class="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                        <i data-lucide="users" class="w-6 h-6"></i>
                    </div>
                    <button onclick="toggleJoin(event, ${c.id})" class="text-xs font-bold border px-3 py-1 rounded-full flex items-center gap-1 transition-all ${btnClass}">
                        ${btnIcon} ${btnText}
                    </button>
                </div>
                <h3 class="font-bold text-lg text-stone-800 mb-1">${c.name}</h3>
                <p class="text-stone-500 text-sm mb-4">${c.desc}</p>
                <div class="flex items-center gap-4 text-xs text-stone-400">
                    <span class="flex items-center gap-1"><i data-lucide="user" class="w-3 h-3"></i> ${c.members} Members</span>
                    <span class="flex items-center gap-1"><i data-lucide="message-square" class="w-3 h-3"></i> Active Daily</span>
                </div>
            </div>
        `;
    });

    html += `
        </div>
        <div class="bg-amber-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            <div class="relative z-10">
                <h2 class="text-2xl font-bold mb-2">Start your own Circle</h2>
                <p class="text-amber-200 mb-6 max-w-lg">Have a collection of rare books? Create a community and define your own rental rules.</p>
                <button onclick="openCommunityModal()" class="bg-white text-amber-900 px-6 py-3 rounded-xl font-bold hover:bg-amber-50 transition flex items-center gap-2">
                    <i data-lucide="plus-circle" class="w-5 h-5"></i> Create Community
                </button>
            </div>
            <i data-lucide="book" class="absolute -bottom-10 -right-10 text-amber-800/50 w-64 h-64 rotate-12"></i>
        </div>
    `;
    container.innerHTML = html;
}

// --- DASHBOARD RENDERER UPDATE ---

function renderDashboard() {
    const container = document.getElementById('app-root');

    // 1. Books Borrowed by User
    const myBorrowed = books.filter(b => b.status === 'rented' && b.borrower === 'CurrentUser');

    // 2. Books Listed by User (Lending)
    // For demo, we assume 'CurrentUser' name matches currentUser.name, or we add an 'ownerId' field.
    // Simplifying: check if owner matches current user name
    const myListings = books.filter(b => b.owner === currentUser.name);

    // --- BORROWED SECTION HTML ---
    let borrowedHtml = '';
    if (myBorrowed.length === 0) {
        borrowedHtml = `
            <div class="bg-white border border-stone-200 border-dashed rounded-xl p-8 text-center">
                <p class="text-stone-400">You aren't renting any books right now.</p>
                <button onclick="navigateTo('browse')" class="text-amber-600 font-semibold mt-2 hover:underline">Browse Catalogue</button>
            </div>
        `;
    } else {
        borrowedHtml = `<div class="space-y-4">`;
        myBorrowed.forEach(book => {
            const daysLeft = Math.ceil((new Date(book.dueDate) - new Date()) / (1000 * 60 * 60 * 24));
            const isOverdue = daysLeft < 0;
            const badgeClass = isOverdue ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700';
            const badgeText = isOverdue ? `Overdue by ${Math.abs(daysLeft)} days` : `${daysLeft} days remaining`;

            borrowedHtml += `
                <div class="bg-white p-4 rounded-xl border border-stone-200 flex flex-col sm:flex-row items-center gap-4 shadow-sm">
                    <img src="${book.cover}" class="w-16 h-24 object-cover rounded-md shadow-sm" alt="cover" />
                    <div class="flex-grow text-center sm:text-left">
                        <h3 class="font-bold text-lg">${book.title}</h3>
                        <div class="text-sm text-stone-500 mb-2">Due: ${new Date(book.dueDate).toLocaleDateString()}</div>
                        <div class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${badgeClass}">
                            ${badgeText}
                        </div>
                    </div>
                    <div class="flex flex-col gap-2 w-full sm:w-auto">
                        <div class="text-xs text-stone-400 text-center sm:text-right">Late Policy: ₹${book.lateFeePerDay}/day</div>
                        <button onclick="openReturnModal(${book.id})" class="bg-stone-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-stone-700 transition">Return Book</button>
                    </div>
                </div>
            `;
        });
        borrowedHtml += `</div>`;
    }

    // --- LISTINGS SECTION HTML ---
    let listingsHtml = '';
    if (myListings.length === 0) {
        listingsHtml = `
            <div class="text-center py-8">
                <p class="text-stone-400 mb-4">You haven't listed any books yet.</p>
                <button onclick="openListModal()" class="bg-amber-100 text-amber-800 px-6 py-3 rounded-xl font-bold hover:bg-amber-200 transition flex items-center gap-2 mx-auto">
                    <i data-lucide="plus-circle" class="w-5 h-5"></i> List Your First Book
                </button>
            </div>
        `;
    } else {
        listingsHtml = `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">`;
        myListings.forEach(book => {
            const statusBadge = book.status === 'available'
                ? `<span class="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-full">Available</span>`
                : `<span class="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-1 rounded-full">Rented Out</span>`;

            listingsHtml += `
                <div class="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex gap-4">
                    <img src="${book.cover}" class="w-16 h-24 object-cover rounded-md" alt="cover">
                    <div class="flex-1">
                        <div class="flex justify-between items-start mb-1">
                            <h4 class="font-bold text-stone-800 line-clamp-1">${book.title}</h4>
                            ${statusBadge}
                        </div>
                        <div class="text-xs text-stone-500 mb-2">₹${book.pricePerDay}/day</div>
                        <div class="text-xs text-stone-400 flex items-center gap-1">
                            <i data-lucide="eye" class="w-3 h-3"></i> 24 views
                        </div>
                    </div>
                </div>
             `;
        });
        listingsHtml += `
            <button onclick="openListModal()" class="border-2 border-dashed border-stone-200 rounded-xl flex flex-col items-center justify-center text-stone-400 hover:border-amber-300 hover:text-amber-600 transition min-h-[120px]">
                <i data-lucide="plus" class="w-8 h-8 mb-1"></i>
                <span class="font-bold text-sm">List Another</span>
            </button>
         </div>`;
    }


    container.innerHTML = `
        <h1 class="text-3xl font-bold text-stone-800 mb-6">My Library</h1>
        
        <!-- BORROWED SECTION -->
        <div class="mb-10">
            <div class="flex items-center gap-2 mb-4">
                <i data-lucide="clock" class="text-amber-600 w-5 h-5"></i>
                <h2 class="text-xl font-bold text-stone-700">Currently Borrowing</h2>
            </div>
            ${borrowedHtml}
        </div>

        <!-- LISTINGS SECTION -->
        <div class="mb-10">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-2">
                    <i data-lucide="library" class="text-amber-600 w-5 h-5"></i>
                    <h2 class="text-xl font-bold text-stone-700">My Collection (Lending)</h2>
                </div>
            </div>
            ${listingsHtml}
        </div>

        <!-- STATS -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
                <div class="text-stone-500 text-sm mb-1">Total Spent</div>
                <div class="text-2xl font-bold text-stone-800">₹4,550.00</div>
            </div>
            <div class="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
                <div class="text-stone-500 text-sm mb-1">Lifetime Reads</div>
                <div class="text-2xl font-bold text-stone-800">12</div>
            </div>
             <div class="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
                <div class="text-stone-500 text-sm mb-1">Earnings</div>
                <div class="text-2xl font-bold text-emerald-600">₹0.00</div>
            </div>
        </div>
    `;
}

// --- LENDING LOGIC ---

function openListModal() {
    if (!currentUser) return;
    document.getElementById('list-book-modal').classList.remove('hidden');
}

function handleListBook(e) {
    e.preventDefault();

    const title = document.getElementById('list-title').value;
    const author = document.getElementById('list-author').value;
    const category = document.getElementById('list-category').value;
    const rate = parseFloat(document.getElementById('list-rate').value);
    const fee = parseFloat(document.getElementById('list-fee').value);
    const cover = document.getElementById('list-cover').value;

    if (title && author && rate) {
        const newBook = {
            id: books.length + 1,
            title: title,
            author: author,
            cover: cover,
            owner: currentUser.name, // Assign to current user
            pricePerDay: rate,
            lateFeePerDay: fee,
            status: "available",
            category: category,
            communityId: 1 // Default or add selector
        };

        books.unshift(newBook); // Add to top
        showToast(`"${title}" listed successfully!`);
        closeModal('list-book-modal');
        renderDashboard(); // Refresh view
    }
}


function renderProfile() {
    const container = document.getElementById('app-root');
    const avatar = currentUser.avatar || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(currentUser.name) + '&background=random';

    container.innerHTML = `
        <div class="max-w-3xl mx-auto">
            <h1 class="text-2xl font-bold text-stone-800 mb-6">My Profile</h1>
            
            <div class="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 flex flex-col items-center sm:flex-row gap-8 mb-6">
                <!-- Profile Image with Upload Overlay -->
                <div class="relative w-32 h-32 rounded-full overflow-hidden group cursor-pointer profile-img-container shadow-md">
                    <img src="${avatar}" class="w-full h-full object-cover" alt="Profile">
                    <div class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <i data-lucide="camera" class="text-white w-8 h-8"></i>
                    </div>
                    <input type="file" accept="image/*" class="absolute inset-0 opacity-0 cursor-pointer" onchange="updateProfilePicture(this.files[0])">
                </div>

                <div class="flex-1 text-center sm:text-left">
                    <h2 class="text-2xl font-bold text-stone-800">${currentUser.name}</h2>
                    <p class="text-stone-500 mb-4">${currentUser.email}</p>
                    <div class="flex gap-4 justify-center sm:justify-start text-sm">
                        <div class="bg-amber-50 px-4 py-2 rounded-lg text-amber-700 font-medium">
                            Joined: ${new Date(currentUser.joined).toLocaleDateString()}
                        </div>
                    </div>
                </div>
            </div>

            <div class="bg-stone-900 rounded-2xl p-6 text-white flex justify-between items-center shadow-lg">
                <div>
                    <div class="text-stone-400 text-sm mb-1">Wallet Balance</div>
                    <div class="text-3xl font-bold">₹${currentUser.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                </div>
                <button class="bg-white text-stone-900 px-6 py-3 rounded-xl font-bold hover:bg-stone-200 transition">
                    Top Up
                </button>
            </div>
        </div>
    `;
    lucide.createIcons();
}

// --- CHECKOUT LOGIC (Multi-Step) ---

function initiateRent(bookId) {
    if (!currentUser) {
        showToast("Please login to rent books", "error");
        navigateTo('login');
        return;
    }
    openCheckoutModal(bookId);
}

function openCheckoutModal(bookId) {
    currentRentBookId = bookId;
    const book = books.find(b => b.id === bookId);

    // Reset State
    checkoutStep = 1;
    document.getElementById('checkout-duration').value = 3;
    setPaymentMethod('upi'); // default

    // Populate data
    document.getElementById('checkout-book-title').innerText = book.title;
    document.getElementById('checkout-book-author').innerText = `by ${book.author}`;
    document.getElementById('checkout-book-cover').src = book.cover;
    document.getElementById('checkout-price').innerText = `₹${book.pricePerDay.toFixed(2)}`;

    updateCheckoutCalculations();
    updateStepUI();

    document.getElementById('checkout-modal').classList.remove('hidden');
    lucide.createIcons();
}

function updateCheckoutCalculations() {
    const book = books.find(b => b.id === currentRentBookId);
    if (!book) return;

    const days = parseInt(document.getElementById('checkout-duration').value);
    const total = days * book.pricePerDay;

    // Updates in Step 1
    document.getElementById('checkout-days-preview').innerText = `${days} Days`;

    // Calculate Dates
    const today = new Date();
    const returnDate = new Date();
    returnDate.setDate(today.getDate() + days);

    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    document.getElementById('checkout-issue-date').innerText = today.toLocaleDateString('en-IN', options);
    document.getElementById('checkout-return-date').innerText = returnDate.toLocaleDateString('en-IN', options);

    // Updates in Step 3
    const totalEl = document.getElementById('checkout-total');
    if (totalEl) totalEl.innerText = `₹${total.toFixed(2)}`;
}

function nextStep() {
    if (checkoutStep >= 3) return;

    // Validation
    if (checkoutStep === 2) {
        // Validate Address Mock
        const inputs = document.querySelectorAll('#address-form input');
        let valid = true;
        inputs.forEach(i => {
            if (!i.value) { valid = false; i.classList.add('border-red-500'); }
            else i.classList.remove('border-red-500');
        });
        // For demo, we can skip strict validation or just warn
        if (!valid && false) { // disable strict for demo ease
            showToast("Please fill address details", "error");
            return;
        }
    }

    checkoutStep++;
    updateStepUI();
}

function previousStep() {
    if (checkoutStep <= 1) return;
    checkoutStep--;
    updateStepUI();
}

function updateStepUI() {
    // Hide all steps
    [1, 2, 3].forEach(s => document.getElementById(`checkout-step-${s}`).classList.add('hidden'));

    // Show current
    document.getElementById(`checkout-step-${checkoutStep}`).classList.remove('hidden');

    // Update Dots & Lines
    for (let i = 1; i <= 3; i++) {
        const dot = document.getElementById(`step-dot-${i}`);
        const line = document.getElementById(`step-line-${i}`);

        dot.className = "step-dot " + (checkoutStep === i ? "active" : (i < checkoutStep ? "completed" : "pending"));
        if (line && i < 3) {
            line.className = "step-line " + (i < checkoutStep ? "completed" : "");
        }
    }

    // Update Buttons
    const backBtn = document.getElementById('btn-back');
    const nextBtn = document.getElementById('btn-next');
    const payBtn = document.getElementById('btn-pay');

    if (checkoutStep === 1) backBtn.classList.add('hidden');
    else backBtn.classList.remove('hidden');

    if (checkoutStep === 3) {
        nextBtn.classList.add('hidden');
        payBtn.classList.remove('hidden');
    } else {
        nextBtn.classList.remove('hidden');
        payBtn.classList.add('hidden');
    }
}

function setPaymentMethod(method) {
    checkoutPaymentMethod = method;

    // Toggle Tabs
    document.getElementById('pay-btn-upi').classList.toggle('active', method === 'upi');
    document.getElementById('pay-btn-card').classList.toggle('active', method === 'card');

    // Toggle Content
    if (method === 'upi') {
        document.getElementById('pay-content-upi').classList.remove('hidden');
        document.getElementById('pay-content-card').classList.add('hidden');
    } else {
        document.getElementById('pay-content-upi').classList.add('hidden');
        document.getElementById('pay-content-card').classList.remove('hidden');
    }
}

function confirmPayment() {
    const bookIndex = books.findIndex(b => b.id === currentRentBookId);
    const book = books[bookIndex];
    const days = parseInt(document.getElementById('checkout-duration').value);
    const total = days * book.pricePerDay;

    if (currentUser.balance < total) {
        showToast("Insufficient wallet balance!", "error");
        return;
    }

    // Process Transaction
    currentUser.balance -= total;
    saveUser(); // Persist balance

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + days);

    books[bookIndex] = {
        ...book,
        status: 'rented',
        borrower: 'CurrentUser',
        dueDate: dueDate.toISOString()
    };

    updateBalanceDisplay();
    showToast(`Successfully rented "${book.title}"`);
    closeModal('checkout-modal');
    navigateTo('dashboard');
}

// --- COMMUNITY LOGIC ---

function openCommunityModal() {
    if (!currentUser) {
        showToast("Login to create a community", "error");
        navigateTo('login');
        return;
    }
    document.getElementById('community-modal').classList.remove('hidden');
}

function handleCreateCommunity(e) {
    e.preventDefault();
    const name = document.getElementById('comm-name').value;
    const desc = document.getElementById('comm-desc').value;

    if (name && desc) {
        const newComm = {
            id: communities.length + 1,
            name: name,
            desc: desc,
            members: 1,
            joined: true
        };
        communities.push(newComm);
        renderCommunities();
        closeModal('community-modal');
        showToast(`Community "${name}" created!`);
    }
}

function toggleJoin(e, id) {
    e.stopPropagation(); // prevent card click
    if (!currentUser) {
        showToast("Login to join communities", "error");
        return;
    }

    const comm = communities.find(c => c.id === id);
    if (comm) {
        comm.joined = !comm.joined;
        comm.members += comm.joined ? 1 : -1;
        renderCommunities();
        showToast(comm.joined ? `Joined "${comm.name}"` : `Left "${comm.name}"`);
    }
}

// --- RETURN LOGIC (Existing) ---

function openReturnModal(bookId) {
    currentReturnBookId = bookId;
    const book = books.find(b => b.id === bookId);
    document.getElementById('return-modal-title').innerText = `Return "${book.title}"`;
    document.getElementById('original-due-date-display').innerText = `Due: ${new Date(book.dueDate).toLocaleDateString()}`;
    document.getElementById('return-date-picker').valueAsDate = new Date(); // Reset to today

    calculateReturnFees();
    document.getElementById('return-modal').classList.remove('hidden');
    lucide.createIcons();
}

function calculateReturnFees() {
    const book = books.find(b => b.id === currentReturnBookId);
    const inputDate = document.getElementById('return-date-picker').value;
    const returnDate = new Date(inputDate);
    const dueDate = new Date(book.dueDate);

    const diffTime = returnDate - dueDate;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const isLate = diffDays > 0;
    const lateFee = isLate ? diffDays * book.lateFeePerDay : 0;

    const lateBox = document.getElementById('late-fee-alert');
    const onTimeBox = document.getElementById('on-time-alert');

    if (isLate) {
        lateBox.classList.remove('hidden');
        onTimeBox.classList.add('hidden');
        document.getElementById('late-days-text').innerText = `You are ${diffDays} day(s) overdue.`;
        document.getElementById('late-fee-amount').innerText = `+ ₹${lateFee.toFixed(2)} Fee`;
    } else {
        lateBox.classList.add('hidden');
        onTimeBox.classList.remove('hidden');
    }
}

function confirmReturn() {
    const bookIndex = books.findIndex(b => b.id === currentReturnBookId);
    const book = books[bookIndex];

    const inputDate = document.getElementById('return-date-picker').value;
    const returnDate = new Date(inputDate);
    const dueDate = new Date(book.dueDate);
    const diffDays = Math.ceil((returnDate - dueDate) / (1000 * 60 * 60 * 24));
    const lateFee = diffDays > 0 ? diffDays * book.lateFeePerDay : 0;

    if (lateFee > 0) {
        currentUser.balance -= lateFee;
        saveUser();
        updateBalanceDisplay();
        showToast(`Book returned late. ₹${lateFee.toFixed(2)} deducted.`, "error");
    } else {
        showToast(`"${book.title}" returned on time. Thank you!`);
    }

    // Reset Book
    books[bookIndex] = {
        ...book,
        status: "available",
        borrower: null,
        dueDate: null
    };

    closeModal('return-modal');
    navigateTo('dashboard');
}


function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
}

// Start
init();
