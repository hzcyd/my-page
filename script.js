// 书签数据配置
const linkData = [
    {
        category: "常用",
        icon: "fas fa-star",
        bookmarks: [
            { name: "Google", url: "https://www.google.com", icon: "fab fa-google" },
            { name: "GitHub", url: "https://github.com", icon: "fab fa-github" },
            { name: "YouTube", url: "https://www.youtube.com", icon: "fab fa-youtube" },
            { name: "Twitter", url: "https://twitter.com", icon: "fab fa-twitter" }
        ]
    },
    {
        category: "工作",
        icon: "fas fa-briefcase",
        bookmarks: [
            { name: "钉钉", url: "https://www.dingtalk.com", icon: "fas fa-comments" },
            { name: "企业微信", url: "https://work.weixin.qq.com", icon: "fab fa-weixin" },
            { name: "腾讯会议", url: "https://meeting.tencent.com", icon: "fas fa-video" },
            { name: "Notion", url: "https://www.notion.so", icon: "fab fa-notion" }
        ]
    },
    {
        category: "娱乐",
        icon: "fas fa-gamepad",
        bookmarks: [
            { name: "B站", url: "https://www.bilibili.com", icon: "fas fa-play-circle" },
            { name: "抖音", url: "https://www.douyin.com", icon: "fas fa-music" },
            { name: "Netflix", url: "https://www.netflix.com", icon: "fas fa-tv" },
            { name: "Spotify", url: "https://www.spotify.com", icon: "fab fa-spotify" }
        ]
    },
    {
        category: "AI工具",
        icon: "fas fa-robot",
        bookmarks: [
            { name: "ChatGPT", url: "https://chat.openai.com", icon: "fas fa-comments" },
            { name: "Claude", url: "https://claude.ai", icon: "fas fa-brain" },
            { name: "Midjourney", url: "https://www.midjourney.com", icon: "fas fa-image" },
            { name: "Copilot", url: "https://github.com/features/copilot", icon: "fas fa-code" }
        ]
    },
    {
        category: "游戏",
        icon: "fas fa-dice",
        bookmarks: [
            { name: "Steam", url: "https://store.steampowered.com", icon: "fab fa-steam" },
            { name: "Epic Games", url: "https://www.epicgames.com", icon: "fas fa-gamepad" },
            { name: "Unity", url: "https://unity.com", icon: "fab fa-unity" },
            { name: "itch.io", url: "https://itch.io", icon: "fas fa-store" }
        ]
    },
    {
        category: "新闻",
        icon: "fas fa-newspaper",
        bookmarks: [
            { name: "知乎", url: "https://www.zhihu.com", icon: "fas fa-question-circle" },
            { name: "微博", url: "https://weibo.com", icon: "fab fa-weibo" },
            { name: "Reddit", url: "https://www.reddit.com", icon: "fab fa-reddit" },
            { name: "Hacker News", url: "https://news.ycombinator.com", icon: "fab fa-hacker-news" }
        ]
    }
];

// 全局变量
let filteredData = [...linkData];

// DOM元素
const bookmarksSection = document.getElementById('bookmarksSection');
const searchInput = document.getElementById('searchInput');
const noResults = document.getElementById('noResults');

// 时间更新功能
function updateTime() {
    const now = new Date();
    
    // 更新时间 (时:分)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    document.getElementById('currentTime').textContent = `${hours}:${minutes}`;
    
    // 更新日期 (年月日+星期)
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const weekDay = weekDays[now.getDay()];
    
    document.getElementById('currentDate').textContent = `${year}年${month}月${day}日 ${weekDay}`;
}

// 渲染书签分类
function renderBookmarks(data) {
    bookmarksSection.innerHTML = '';
    
    if (data.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    data.forEach((category, categoryIndex) => {
        if (category.bookmarks.length === 0) return;
        
        // 创建分类卡片
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        categoryCard.style.animationDelay = `${categoryIndex * 0.1}s`;
        
        // 创建分类头部
        const categoryHeader = document.createElement('div');
        categoryHeader.className = 'category-header';
        
        const categoryIcon = document.createElement('div');
        categoryIcon.className = 'category-icon';
        categoryIcon.innerHTML = `<i class="${category.icon}"></i>`;
        
        const categoryTitle = document.createElement('h2');
        categoryTitle.className = 'category-title';
        categoryTitle.textContent = category.category;
        
        categoryHeader.appendChild(categoryIcon);
        categoryHeader.appendChild(categoryTitle);
        
        // 创建书签列表
        const bookmarksList = document.createElement('div');
        bookmarksList.className = 'bookmarks-list';
        
        category.bookmarks.forEach(bookmark => {
            const bookmarkItem = document.createElement('a');
            bookmarkItem.className = 'bookmark-item';
            bookmarkItem.href = bookmark.url;
            bookmarkItem.target = '_blank';
            bookmarkItem.rel = 'noopener noreferrer';
            
            const bookmarkIcon = document.createElement('div');
            bookmarkIcon.className = 'bookmark-icon';
            bookmarkIcon.innerHTML = `<i class="${bookmark.icon}"></i>`;
            
            const bookmarkName = document.createElement('div');
            bookmarkName.className = 'bookmark-name';
            bookmarkName.textContent = bookmark.name;
            
            bookmarkItem.appendChild(bookmarkIcon);
            bookmarkItem.appendChild(bookmarkName);
            bookmarksList.appendChild(bookmarkItem);
        });
        
        categoryCard.appendChild(categoryHeader);
        categoryCard.appendChild(bookmarksList);
        bookmarksSection.appendChild(categoryCard);
    });
}

// 搜索功能
function filterBookmarks(searchTerm) {
    if (!searchTerm.trim()) {
        filteredData = [...linkData];
    } else {
        filteredData = linkData.map(category => {
            const filteredBookmarks = category.bookmarks.filter(bookmark => 
                bookmark.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                bookmark.url.toLowerCase().includes(searchTerm.toLowerCase())
            );
            
            return {
                ...category,
                bookmarks: filteredBookmarks
            };
        }).filter(category => category.bookmarks.length > 0);
    }
    
    renderBookmarks(filteredData);
}

// 事件监听器
searchInput.addEventListener('input', (e) => {
    filterBookmarks(e.target.value);
});

// 初始化
function init() {
    updateTime();
    setInterval(updateTime, 1000);
    renderBookmarks(linkData);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);

// 添加键盘快捷键支持
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K 聚焦搜索框
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
    
    // Escape 清空搜索框
    if (e.key === 'Escape' && document.activeElement === searchInput) {
        searchInput.value = '';
        filterBookmarks('');
        searchInput.blur();
    }
});

// 添加页面可见性变化监听，优化性能
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        updateTime();
    }
});