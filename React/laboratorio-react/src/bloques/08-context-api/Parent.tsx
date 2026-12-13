import Middle from "./Middle";
import { UserContext } from "./UserContext";

export default function Parent() {
  const userName = "Marc";

  return (
    <UserContext.Provider value={{ userName }}>
      <Middle />
    </UserContext.Provider>
  );
}
