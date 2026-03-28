export default function TrendingCard({ topic, posts, category }) {
  return (
    <div className="trending-item">
      <span className="trending-item__category">{category}</span>
      <h4 className="trending-item__topic">{topic}</h4>
      <span className="trending-item__posts">{posts} posts</span>
    </div>
  );
}
