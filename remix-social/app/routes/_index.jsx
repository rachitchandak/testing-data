import PostCard from '../components/PostCard';
import StoryBubble from '../components/StoryBubble';
import TrendingCard from '../components/TrendingCard';
import SuggestedUser from '../components/SuggestedUser';

const stories = [
  { name: 'You', avatar: 'https://i.pravatar.cc/150?img=32', hasNew: false },
  { name: 'Sarah', avatar: 'https://i.pravatar.cc/150?img=1', hasNew: true },
  { name: 'Mike', avatar: 'https://i.pravatar.cc/150?img=3', hasNew: true },
  { name: 'Luna', avatar: 'https://i.pravatar.cc/150?img=5', hasNew: true },
  { name: 'Alex', avatar: 'https://i.pravatar.cc/150?img=7', hasNew: false },
  { name: 'Priya', avatar: 'https://i.pravatar.cc/150?img=9', hasNew: true },
  { name: 'Jake', avatar: 'https://i.pravatar.cc/150?img=11', hasNew: false },
];

const posts = [
  { id: 1, author: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?img=1', content: 'Just shipped the new design system at work! 🚀 Really proud of what our team accomplished over the past 3 months. Open source release coming soon!', image: 'https://picsum.photos/seed/post1/600/400', likes: 234, comments: 42, time: '2h ago', verified: true },
  { id: 2, author: 'Mike Johnson', avatar: 'https://i.pravatar.cc/150?img=3', content: 'Morning coffee and code. The best combination. ☕💻 Working on something exciting that I can\'t wait to share with everyone!', likes: 156, comments: 18, time: '4h ago', verified: false },
  { id: 3, author: 'Luna Garcia', avatar: 'https://i.pravatar.cc/150?img=5', content: 'Just returned from an incredible trip to Japan 🇯🇵 The cherry blossoms in Kyoto were absolutely breathtaking. Here\'s a shot from Fushimi Inari shrine.', image: 'https://picsum.photos/seed/post3/600/400', likes: 892, comments: 67, time: '6h ago', verified: true },
  { id: 4, author: 'Alex Rivera', avatar: 'https://i.pravatar.cc/150?img=7', content: 'Hot take: TypeScript > JavaScript in every production codebase. Fight me. 😤', likes: 1204, comments: 328, time: '8h ago', verified: true },
];

const trending = [
  { topic: '#WebDev2026', posts: '12.4K', category: 'Technology' },
  { topic: '#AIArt', posts: '8.9K', category: 'Creative' },
  { topic: '#RemoteWork', posts: '5.2K', category: 'Lifestyle' },
  { topic: '#ReactConf', posts: '3.1K', category: 'Technology' },
];

const suggested = [
  { name: 'Priya Sharma', avatar: 'https://i.pravatar.cc/150?img=9', handle: 'priya_dev', bio: 'Full-stack engineer' },
  { name: 'Jake Wilson', avatar: 'https://i.pravatar.cc/150?img=11', handle: 'jakew', bio: 'Product designer' },
  { name: 'Emma Walsh', avatar: 'https://i.pravatar.cc/150?img=13', handle: 'emmawalsh', bio: 'Tech writer' },
];

export default function Index() {
  return (
    <div className="social-app">
      <header className="social-header">
        <div className="social-header__inner">
          <span className="social-header__logo">⚡ Pulse</span>
          <nav className="social-header__nav">
            <a href="/" className="social-nav-link active">🏠 Home</a>
            <a href="/" className="social-nav-link">🔍 Explore</a>
            <a href="/" className="social-nav-link">🔔 Alerts</a>
            <a href="/" className="social-nav-link">✉️ Messages</a>
          </nav>
          <div className="social-header__profile">
            <img src="https://i.pravatar.cc/150?img=32" alt="Profile" className="social-header__avatar" />
          </div>
        </div>
      </header>

      <main className="social-main">
        <div className="social-layout">
          <div className="feed-column">
            <div className="stories-row">
              {stories.map(s => <StoryBubble key={s.name} {...s} />)}
            </div>

            <div className="compose-box">
              <img src="https://i.pravatar.cc/150?img=32" alt="You" className="compose-avatar" />
              <input type="text" placeholder="What's on your mind?" className="compose-input" />
              <button className="compose-btn">Post</button>
            </div>

            <div className="posts-feed">
              {posts.map(post => <PostCard key={post.id} {...post} />)}
            </div>
          </div>

          <aside className="sidebar-column">
            <div className="sidebar-section">
              <h3 className="sidebar-title">🔥 Trending</h3>
              {trending.map(t => <TrendingCard key={t.topic} {...t} />)}
            </div>
            <div className="sidebar-section">
              <h3 className="sidebar-title">👥 Suggested for You</h3>
              {suggested.map(u => <SuggestedUser key={u.handle} {...u} />)}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
