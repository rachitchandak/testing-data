export default function SuggestedUser({ name, avatar, handle, bio }) {
  return (
    <div className="suggested-user">
      <img src={avatar} alt={name} className="suggested-user__avatar" />
      <div className="suggested-user__info">
        <span className="suggested-user__name">{name}</span>
        <span className="suggested-user__handle">@{handle}</span>
      </div>
      <button className="suggested-user__follow">Follow</button>
    </div>
  );
}
