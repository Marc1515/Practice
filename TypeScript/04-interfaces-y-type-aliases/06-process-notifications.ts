/*
Ejercicio 6 — processNotifications

Una aplicación puede enviar distintos tipos de notificaciones.

Cada notificación comparte algunos datos comunes, pero cada tipo
tiene propiedades distintas.


TIPOS DE NOTIFICACIÓN

1. Email notification

Propiedades comunes:
- readonly id: number
- recipient: string
- sent: boolean

Propiedades específicas:
- channel: "email"
- subject: string
- body: string


2. SMS notification

Propiedades comunes:
- readonly id: number
- recipient: string
- sent: boolean

Propiedades específicas:
- channel: "sms"
- message: string


3. Push notification

Propiedades comunes:
- readonly id: number
- recipient: string
- sent: boolean

Propiedades específicas:
- channel: "push"
- title: string
- message: string
- deviceId: string


--------------------------------------------------
PRIMER OBJETIVO
--------------------------------------------------

Modela correctamente estos datos.

Debes tener:

- Una estructura común para las propiedades compartidas.
- Una estructura específica para cada tipo de notificación.
- Un único tipo Notification que pueda representar cualquiera de las tres.


IMPORTANTE:

Esta vez tú decides cuándo usar:

- interface
- type
- extends
- union types


--------------------------------------------------
RESULTADO DEL PROCESAMIENTO
--------------------------------------------------

Queremos convertir cada Notification en un resultado más sencillo.

Una notificación procesada debe tener:

{
  id: number;
  channel: "email" | "sms" | "push";
  recipient: string;
  sent: boolean;
  preview: string;
}


El preview depende del channel.


EMAIL

preview:

"SUBJECT - BODY"

Ejemplo:

"Welcome - Thanks for joining us"


SMS

preview:

el contenido de message


PUSH

preview:

"TITLE - MESSAGE"

Ejemplo:

"New message - You have a new notification"


--------------------------------------------------
FUNCIÓN
--------------------------------------------------

Crea:

processNotifications(notifications: Notification[]): ProcessedNotification[]


La función debe:

- Recorrer todas las notificaciones.
- Crear un nuevo objeto ProcessedNotification por cada una.
- No modificar los objetos originales.
- Usar channel para hacer narrowing.
- Generar correctamente preview dependiendo del tipo.
- Devolver un array nuevo.


DATOS DE PRUEBA:
*/

export {};

interface BaseNotification {
  readonly id: number;
  recipient: string;
  sent: boolean;
}

interface EmailNotification extends BaseNotification {
  channel: "email";
  subject: string;
  body: string;
}

interface SMSNotification extends BaseNotification {
  channel: "sms";
  message: string;
}

interface PushNotification extends BaseNotification {
  channel: "push";
  title: string;
  message: string;
  deviceId: string;
}

type Notification = EmailNotification | SMSNotification | PushNotification;

interface ProcessedNotification {
  id: number;
  channel: "email" | "sms" | "push";
  recipient: string;
  sent: boolean;
  preview: string;
}

const notifications: Notification[] = [
  {
    id: 1,
    recipient: "marc@example.com",
    sent: true,
    channel: "email",
    subject: "Welcome",
    body: "Thanks for joining us",
  },
  {
    id: 2,
    recipient: "+353111111111",
    sent: false,
    channel: "sms",
    message: "Your verification code is 1234",
  },
  {
    id: 3,
    recipient: "user-42",
    sent: true,
    channel: "push",
    title: "New message",
    message: "You have a new notification",
    deviceId: "device-abc",
  },
];

function processNotifications(
  notifications: Notification[],
): ProcessedNotification[] {
  return notifications.map((notification) => {
    let preview = "";
    switch (notification.channel) {
      case "email":
        preview = `${notification.subject} - ${notification.body}`;
        break;

      case "sms":
        preview = notification.message;
        break;

      case "push":
        preview = `${notification.title} - ${notification.message}`;
        break;
    }

    return {
      id: notification.id,
      channel: notification.channel,
      recipient: notification.recipient,
      sent: notification.sent,
      preview,
    };
  });
}

console.log(processNotifications(notifications));

/*
Resultado esperado:

[
  {
    id: 1,
    channel: "email",
    recipient: "marc@example.com",
    sent: true,
    preview: "Welcome - Thanks for joining us"
  },
  {
    id: 2,
    channel: "sms",
    recipient: "+353111111111",
    sent: false,
    preview: "Your verification code is 1234"
  },
  {
    id: 3,
    channel: "push",
    recipient: "user-42",
    sent: true,
    preview: "New message - You have a new notification"
  }
]
*/

/*
RESTRICCIONES

- No uses any.
- No uses type assertions con "as".
- No modifiques el array original.
- No modifiques las notificaciones originales.
- Debes declarar explícitamente el tipo de retorno de processNotifications.
- Debes usar channel para hacer narrowing.
- Intenta evitar lógica duplicada.
*/

/*
Explanation:
- BaseNotification defines the properties shared by every notification:
  id, recipient, and sent.

- EmailNotification, SMSNotification, and PushNotification extend
  BaseNotification and add their own specific properties.

- Notification is a union type:

    EmailNotification | SMSNotification | PushNotification

- The channel property works as the discriminant.

- Inside the switch, TypeScript performs narrowing depending on
  notification.channel.

- In the "email" case, TypeScript knows that notification is an
  EmailNotification, so subject and body are available.

- In the "sms" case, TypeScript knows that notification is an
  SMSNotification, so message is available.

- In the "push" case, TypeScript knows that notification is a
  PushNotification, so title, message, and deviceId are available.

- preview is declared before the switch because it is the only value
  that changes depending on the notification type.

- The switch is only responsible for calculating preview.

- After the switch, the common ProcessedNotification object is created
  only once.

- This avoids repeating:

    id
    channel
    recipient
    sent
    preview

  inside every case.

- map() is used because every Notification is transformed into exactly
  one ProcessedNotification.

- map() creates a new array, so the original notifications array is
  not modified.

- The original notification objects are also not modified.

- An empty notifications array does not need special handling:

    processNotifications([])

  simply returns:

    []

  which is a valid ProcessedNotification[].

Time Complexity: O(n)
- map() traverses the notifications array once.
- Each notification requires only constant-time operations.
- Therefore, the time complexity is O(n), where n is the number
  of notifications.

Space Complexity: O(n)
- map() creates a new array containing one ProcessedNotification
  for every input notification.
- Therefore, the required space grows linearly with the number
  of notifications.
*/
