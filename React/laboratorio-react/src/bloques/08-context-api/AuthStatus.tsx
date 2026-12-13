import { useContext } from "react";
import { AuthContext } from "./AuthContext";

export default function AuthStatus() {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <div>
      {user === null ? (
        <>
          <p>Not logged in</p>
          <button
            onClick={() => login({ name: "Marc", email: "marc@gmail.com" })}
          >
            Login
          </button>
        </>
      ) : (
        <>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <button onClick={logout}>Logout</button>
        </>
      )}
    </div>
  );
}
