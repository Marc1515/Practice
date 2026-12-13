export {};

// Ejercicio 8 — Required<T>

interface AppConfig {
  appName: string;
  theme?: "light" | "dark";
  notifications?: boolean;
  maxRetries?: number;
}

type CompleteAppConfig = Required<AppConfig>;

// Implementa la función con el tipo de retorno correcto.
function completeAppConfig(config: AppConfig): CompleteAppConfig {
  return {
    ...config,
    theme: config.theme ?? "light",
    notifications: config.notifications ?? true,
    maxRetries: config.maxRetries ?? 3,
  };
}

// Resultado esperado:
// {
//   appName: "Trainer",
//   theme: "light",
//   notifications: true,
//   maxRetries: 3
// }
console.log(
  completeAppConfig({
    appName: "Trainer",
  }),
);

// Resultado esperado:
// {
//   appName: "Dashboard",
//   theme: "dark",
//   notifications: false,
//   maxRetries: 5
// }
console.log(
  completeAppConfig({
    appName: "Dashboard",
    theme: "dark",
    notifications: false,
    maxRetries: 5,
  }),
);

/*
Explanation:
This function receives a configuration object with optional
properties and returns a complete configuration.

Required<AppConfig> ensures that all properties in the
returned object are mandatory.

The spread operator creates a new object by copying
the original configuration without mutating it.

The nullish coalescing operator (??) provides default
values only when a property is null or undefined.
This preserves valid values such as false and 0.

Time Complexity: O(n)
- The spread operator copies n enumerable properties
  from the original object.
- Assigning the default values takes O(1).
- Since AppConfig has a fixed number of properties,
  the expected complexity is O(1).

Space Complexity: O(n)
- A new object is created with copies of the original
  object's properties.
- For the fixed AppConfig structure, the expected
  complexity is O(1).
*/
