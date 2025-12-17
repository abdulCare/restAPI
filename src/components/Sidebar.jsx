import PopularPosts from "./PopularPosts";
import TagsBox from "./TagsBox";

export default function Sidebar({ profile, popularPosts = [], tags = [], activeTag, onTagSelect }) {
  return (
    <>
      <div className="info-block profile-card">
        <img id="profileImg" src={profile.avatarUrl} alt="Avatar" />
        <div className="info-text">
          <h3 className="card-title" id="profileName">
            {profile.name}
          </h3>
          <p className="profile-bio" id="profileBio">
            {profile.bio}
          </p>
        </div>
      </div>

      <PopularPosts items={popularPosts} />
      {tags.length > 0 && (
        <TagsBox tags={tags} activeTag={activeTag} onTagSelect={onTagSelect} />
      )}
    </>
  );
}
