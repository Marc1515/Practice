/*
Ejercicio 8 — handleNotification

Crea tres types:

EmailNotification:
- type: "email"
- email: string
- subject: string

SmsNotification:
- type: "sms"
- phone: string
- message: string

PushNotification:
- type: "push"
- deviceId: string
- title: string

Después crea un type Notification que sea la unión de los tres tipos anteriores.

Crea una función llamada handleNotification.

La función debe:

- Recibir un parámetro notification de tipo Notification.
- Devolver siempre un string.

Comportamiento:

Si type es "email":
- Devuelve:
  "Email to marc@email.com: Welcome"

Si type es "sms":
- Devuelve:
  "SMS to +353123456789: Your code is 1234"

Si type es "push":
- Devuelve:
  "Push to device-001: New message"

Importante:
- Debes crear tú todos los types.
- Usa una discriminated union basada en la propiedad type.
- Usa narrowing comprobando notification.type.
- Usa los valores reales del objeto; no hardcodees email, subject, phone, message, etc.
- El retorno debe estar tipado explícitamente.
- No uses any.
*/

export {};

type EmailNotification = {
  type: "email";
  email: string;
  subject: string;
};

type SmsNotification = {
  type: "sms";
  phone: string;
  message: string;
};

type PushNotification = {
  type: "push";
  deviceId: string;
  title: string;
};

type Notification = EmailNotification | SmsNotification | PushNotification;

const notification1: Notification = {
  type: "email",
  email: "marc@email.com",
  subject: "Welcome",
};

const notification2: Notification = {
  type: "sms",
  phone: "+353123456789",
  message: "Your code is 1234",
};

const notification3: Notification = {
  type: "push",
  deviceId: "device-001",
  title: "New message",
};

function handleNotification(notification: Notification): string {
  switch (notification.type) {
    case "email":
      return `Email to ${notification.email}: ${notification.subject}`;

    case "sms":
      return `SMS to ${notification.phone}: ${notification.message}`;

    case "push":
      return `Push to ${notification.deviceId}: ${notification.title}`;
  }
}

console.log(handleNotification(notification1));
console.log(handleNotification(notification2));
console.log(handleNotification(notification3));

// Resultado esperado:
// Email to marc@email.com: Welcome
// SMS to +353123456789: Your code is 1234
// Push to device-001: New message

/*
Explanation:
The Notification type is a discriminated union composed of:

EmailNotification | SmsNotification | PushNotification

All three types share the same property:

type

But each one has a different literal value:

"email"
"sms"
"push"

The handleNotification function receives a Notification and explicitly
returns a string.

The switch statement checks notification.type.

When type is "email", TypeScript narrows notification to EmailNotification,
so email and subject can be accessed safely.

When type is "sms", TypeScript narrows notification to SmsNotification,
so phone and message can be accessed safely.

When type is "push", TypeScript narrows notification to PushNotification,
so deviceId and title can be accessed safely.

The function uses the actual values from each object instead of hardcoding
the output data.

Time Complexity: O(1)
The function performs a fixed number of checks and property accesses.

Space Complexity: O(1)
The function does not create any data structure whose size depends on the input.
*/
