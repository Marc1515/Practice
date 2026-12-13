import { useEffect, useRef, useState } from "react";

export default function TimerRef() {
  const [seconds, setSeconds] = useState<number>(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function handleStart() {
    if (intervalRef.current !== null) {
      return;
    }

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  }

  function handleStop() {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, []);

  return (
    <div>
      <p>Seconds: {seconds}</p>
      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
    </div>
  );
}

/**
 * Explicación:
 *
 * `TimerRef` utiliza `useState`, `useRef` y `useEffect` para crear un contador
 * automático controlado mediante un intervalo.
 *
 * `seconds` se guarda en un estado:
 *
 * const [seconds, setSeconds] = useState<number>(0);
 *
 * Se utiliza `useState` porque el valor de `seconds` aparece en la interfaz y,
 * por tanto, cada cambio debe provocar un nuevo render.
 *
 * El identificador devuelto por `setInterval` se guarda en una ref:
 *
 * const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
 *
 * La ref comienza con `null` porque inicialmente no existe ningún intervalo
 * activo.
 *
 * `useRef` es apropiado para guardar el ID del intervalo porque necesitamos
 * conservarlo entre renders, pero cambiar ese valor no debe provocar un nuevo
 * render del componente.
 *
 * Cuando el usuario pulsa `Start`, `handleStart` comprueba primero si ya existe
 * un intervalo:
 *
 * if (intervalRef.current !== null) {
 *   return;
 * }
 *
 * Esto evita crear múltiples intervalos simultáneos si el usuario pulsa
 * varias veces el botón `Start`.
 *
 * Si no existe ningún intervalo, se crea uno con `setInterval` y su ID se
 * guarda en:
 *
 * intervalRef.current
 *
 * Cada segundo se ejecuta:
 *
 * setSeconds((prev) => prev + 1);
 *
 * Se utiliza la actualización funcional para trabajar siempre con el valor
 * más reciente del estado y evitar problemas con valores antiguos capturados
 * por el callback del intervalo.
 *
 * Cuando el usuario pulsa `Stop`, se comprueba si existe un intervalo activo.
 *
 * Si existe, se elimina mediante:
 *
 * clearInterval(intervalRef.current);
 *
 * Después se vuelve a establecer:
 *
 * intervalRef.current = null;
 *
 * Esto indica que ya no existe ningún intervalo activo y permite volver a
 * pulsar `Start` posteriormente.
 *
 * También se utiliza un `useEffect` con array de dependencias vacío para
 * registrar un cleanup:
 *
 * useEffect(() => {
 *   return () => {
 *     ...
 *   };
 * }, []);
 *
 * El cleanup se ejecuta cuando el componente se desmonta.
 *
 * Si todavía existe un intervalo activo, se elimina para evitar que siga
 * ejecutándose después de que el componente haya desaparecido.
 *
 * Flujo:
 *
 * componente se monta
 * ↓
 * intervalRef.current = null
 * ↓
 * usuario pulsa Start
 * ↓
 * se crea setInterval
 * ↓
 * su ID se guarda en intervalRef.current
 * ↓
 * cada segundo
 * ↓
 * setSeconds(prev => prev + 1)
 * ↓
 * seconds cambia
 * ↓
 * React vuelve a renderizar
 *
 * Al pulsar Stop:
 *
 * clearInterval(intervalRef.current)
 * ↓
 * intervalRef.current = null
 *
 * Si el componente se desmonta:
 *
 * se ejecuta el cleanup
 * ↓
 * se elimina cualquier intervalo que siga activo
 *
 * Este ejercicio muestra claramente la diferencia entre `useState` y
 * `useRef`.
 *
 * `useState` se utiliza para valores que afectan a la interfaz y deben provocar
 * nuevos renders.
 *
 * `useRef` se utiliza para conservar información mutable entre renders cuando
 * modificarla no debe provocar un render.
 *
 * Time Complexity:
 * O(1)
 *
 * Cada tick del intervalo realiza una única actualización del estado.
 * Las operaciones de iniciar, detener y limpiar el intervalo también tienen
 * coste constante.
 *
 * Space Complexity:
 * O(1)
 *
 * El componente mantiene un único estado numérico y una única referencia al
 * ID del intervalo, por lo que el espacio utilizado es constante.
 */
