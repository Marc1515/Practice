import { useContext } from "react";
import { UserContext } from "./UserContext";

export default function Child() {
  const { userName } = useContext(UserContext);

  return (
    <div>
      <p>User: {userName}</p>
    </div>
  );
}
