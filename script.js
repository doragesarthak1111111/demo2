// Sample posts data
let posts = [
    {
        id: 1,
        author: "John Doe",
        avatar: "https://via.placeholder.com/50",
        time: "2 hours ago",
        content: "Just finished my web development project! Feeling great!",
        image: "https://via.placeholder.com/600x300",
        likes: 45,
        comments: 12,
        shares: 5,
        liked: false
    },
    {
        id: 2,
        author: "Jane Smith",
        avatar: "https://via.placeholder.com/50",
        time: "5 hours ago",
        content: "Beautiful sunset today! Nature is amazing.",
        image: "https://via.placeholder.com/600x300",
        likes: 128,
        comments: 34,
        shares: 18,
        liked: false
    },
    {
        id: 3,
        author: "Mike Johnson",
        avatar: "https://via.placeholder.com/50",
        time: "1 day ago",
        content: "Learning JavaScript is fun! Here's my first project.",
        image: "",
        likes: 67,
        comments: 23,
        shares: 11,
        liked: false
    }
];

// Load posts on page load
window.onload = function() {
    if (document.getElementById('postsContainer')) {
        displayPosts();
    }
};

// Display posts
function displayPosts() {
    const container = document.getElementById('postsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    posts.forEach(post => {
        const postHTML = `
            <div class="post">
                <div class="post-header">
                    <img src="${post.avatar}" alt="${post.author}">
                    <div>
                        <div class="post-author">${post.author}</div>
                        <div class="post-time">${post.time}</div>
                    </div>
                </div>
                <div class="post-content">${post.content}</div>
                ${post.image ? `<img src="${post.image}" alt="Post image" class="post-image">` : ''}
                <div class="post-stats">
                    <span>${post.likes} Likes</span>
                    <span>${post.comments} Comments</span>
                    <span>${post.shares} Shares</span>
                </div>
                <div class="post-buttons">
                    <button onclick="likePost(${post.id})" class="${post.liked ? 'liked' : ''}">
                        ${post.liked ? '❤️' : '🤍'} Like
                    </button>
                    <button onclick="commentPost(${post.id})">💬 Comment</button>
                    <button onclick="sharePost(${post.id})">↗️ Share</button>
                </div>
            </div>
        `;
        container.innerHTML += postHTML;
    });
}

// Create new post
function createPost() {
    const textarea = document.getElementById('postText');
    const content = textarea.value.trim();
    
    if (content === '') {
        alert('Please write something!');
        return;
    }
    
    const newPost = {
        id: posts.length + 1,
        author: "You",
        avatar: "https://via.placeholder.com/50",
        time: "Just now",
        content: content,
        image: "",
        likes: 0,
        comments: 0,
        shares: 0,
        liked: false
    };
    
    posts.unshift(newPost);
    displayPosts();
    textarea.value = '';
    alert('Post created successfully!');
}

// Like post
function likePost(id) {
    const post = posts.find(p => p.id === id);
    if (post) {
        if (post.liked) {
            post.likes--;
            post.liked = false;
        } else {
            post.likes++;
            post.liked = true;
        }
        displayPosts();
    }
}

// Comment on post
function commentPost(id) {
    const comment = prompt('Write your comment:');
    if (comment) {
        const post = posts.find(p => p.id === id);
        if (post) {
            post.comments++;
            displayPosts();
            alert('Comment added!');
        }
    }
}

// Share post
function sharePost(id) {
    const post = posts.find(p => p.id === id);
    if (post) {
        post.shares++;
        displayPosts();
        alert('Post shared!');
    }
}

// Add photo (placeholder)
function addPhoto() {
    alert('Photo upload feature coming soon!');
}

// Add video (placeholder)
function addVideo() {
    alert('Video upload feature coming soon!');
}

// Search content
function searchContent() {
    const searchBox = document.getElementById('searchBox');
    const query = searchBox.value.toLowerCase();
    
    if (query === '') {
        displayPosts();
        return;
    }
    
    const filteredPosts = posts.filter(post => 
        post.content.toLowerCase().includes(query) || 
        post.author.toLowerCase().includes(query)
    );
    
    const container = document.getElementById('postsContainer');
    if (container) {
        container.innerHTML = '';
        
        if (filteredPosts.length === 0) {
            container.innerHTML = '<p style="text-align:center; padding:40px;">No results found</p>';
            return;
        }
        
        filteredPosts.forEach(post => {
            const postHTML = `
                <div class="post">
                    <div class="post-header">
                        <img src="${post.avatar}" alt="${post.author}">
                        <div>
                            <div class="post-author">${post.author}</div>
                            <div class="post-time">${post.time}</div>
                        </div>
                    </div>
                    <div class="post-content">${post.content}</div>
                    ${post.image ? `<img src="${post.image}" alt="Post image" class="post-image">` : ''}
                </div>
            `;
            container.innerHTML += postHTML;
        });
    }
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        alert('Logged out successfully!');
        // In a real app, redirect to login page
        // window.location.href = 'login.html';
    }
}

// Edit profile
function editProfile() {
    const name = prompt('Enter your name:');
    const bio = prompt('Enter your bio:');
    
    if (name && bio) {
        document.querySelector('.profile-details h2').textContent = name;
        document.querySelector('.profile-details p').textContent = bio;
        alert('Profile updated!');
    }
}

// Send message
function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();
    
    if (message === '') {
        return;
    }
    
    const chatMessages = document.querySelector('.chat-messages');
    const messageHTML = `
        <div class="message sent">
            <div class="message-content">${message}</div>
        </div>
    `;
    
    chatMessages.innerHTML += messageHTML;
    chatMessages.scrollTop = chatMessages.scrollHeight;
    input.value = '';
}

// Select conversation
function selectConversation(element) {
    document.querySelectorAll('.conversation').forEach(conv => {
        conv.classList.remove('active');
    });
    element.classList.add('active');
}
