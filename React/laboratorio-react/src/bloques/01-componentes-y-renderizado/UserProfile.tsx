import UserCard from "./UserCard";
import type { UserCardProps } from "./UserCard";

export interface UserProfileProps extends UserCardProps {
  bio: string;
  city: string;
}

type ProfileDetailsProps = Pick<UserProfileProps, "bio" | "city">;

function ProfileDetails({ bio, city }: ProfileDetailsProps) {
  return (
    <>
      <h2>Biografía</h2>
      <h3>{bio}</h3>
      <p>{city}</p>
    </>
  );
}

function UserProfile({ name, email, role, bio, city }: UserProfileProps) {
  return (
    <div>
      <UserCard name={name} email={email} role={role} />
      <ProfileDetails bio={bio} city={city} />
    </div>
  );
}

export default UserProfile;
