import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

export default function useLocalStorage(
  key: string,
  initialValue: string,
): [string, Dispatch<SetStateAction<string>>] {
  const storedValue = localStorage.getItem(key);

  const [userName, setUserName] = useState(storedValue ?? initialValue);

  useEffect(() => {
    localStorage.setItem(key, userName);
  }, [key, userName]);

  return [userName, setUserName];
}
