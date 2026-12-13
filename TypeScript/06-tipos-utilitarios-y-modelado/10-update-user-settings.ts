export {};

// Ejercicio 10 — Pick<T> + Partial<T> + Readonly<T>

interface UserSettings {
  userId: number;
  theme: "light" | "dark";
  notifications: boolean;
  language: "en" | "es";
}

type SettingsPatch = Partial<Pick<UserSettings, "theme" | "notifications">>;

type ReadonlySettings = Readonly<UserSettings>;

function updateUserSettings(
  settings: ReadonlySettings,
  changes: SettingsPatch,
): ReadonlySettings {
  return {
    ...settings,
    ...changes,
  };
}

// TESTS

const originalSettings: UserSettings = {
  userId: 1,
  theme: "light",
  notifications: true,
  language: "es",
};

// TEST 1
console.log(
  updateUserSettings(originalSettings, {
    theme: "dark",
  }),
);

// Resultado esperado:
// {
//   userId: 1,
//   theme: "dark",
//   notifications: true,
//   language: "es"
// }

// TEST 2
console.log(
  updateUserSettings(originalSettings, {
    notifications: false,
  }),
);

// Resultado esperado:
// {
//   userId: 1,
//   theme: "light",
//   notifications: false,
//   language: "es"
// }

// TEST 3
console.log(originalSettings);

// El objeto original debe permanecer sin cambios.

/*
Explanation:
This function updates user settings without modifying
the original object.

Pick<T> selects only the theme and notifications
properties from UserSettings.

Partial<T> makes both properties optional, allowing
the function to receive only the settings that need
to be updated.

Readonly<T> makes all properties of UserSettings
read-only at the TypeScript level.

The spread operator creates a new object by copying
the original settings first and then applying the
provided changes.

Properties not included in changes retain their
original values.

Time Complexity: O(1)
- The function copies a fixed number of properties.
- For a general object with n properties, copying
  would take O(n) time.

Space Complexity: O(1)
- A new object with a fixed number of properties
  is created.
- For a general object with n properties, the
  additional space would be O(n).
*/
