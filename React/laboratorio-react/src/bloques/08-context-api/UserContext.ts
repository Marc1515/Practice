import { createContext } from "react";

type UserContextValue = { userName: string };

export const UserContext = createContext<UserContextValue>({
  userName: "",
});
