export default function PostCard({ author, avatar, content, image, likes, comments, time, verified }) {
  return (
    <article className="post-card">
      <div className="post-card__header">
        <img src={avatar} alt={author} className="post-card__avatar" />
        <div className="post-card__author-info">
          <span className="post-card__author">
            {author} {verified && <span className="post-card__verified">✓</span>}
          </span>
          <span className="post-card__time">{time}</span>
        </div>
        <button className="post-card__more" aria-label="More options">⋯</button>
      </div>
      <p className="post-card__content">{content}</p>
      {image && (
        <div className="post-card__image-wrapper">
          <img src={image} alt="Post" className="post-card__image" />
        </div>
      )}
      <div className="post-card__actions">
        <button className="post-action">❤️ {likes}</button>
        <button className="post-action">💬 {comments}</button>
        <button className="post-action">🔄 Share</button>
        <button className="post-action">🔖 Save</button>
      </div>
    </article>
  );
}
