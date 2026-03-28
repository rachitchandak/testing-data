export default function StoryBubble({ name, avatar, hasNew }) {
  return (
    <div className="story-bubble">
      <div className={`story-bubble__ring ${hasNew ? 'story-bubble__ring--new' : ''}`}>
        <img src={avatar} alt={name} className="story-bubble__avatar" />
      </div>
      <span className="story-bubble__name">{name}</span>
    </div>
  );
}
