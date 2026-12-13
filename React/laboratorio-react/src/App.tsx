import "./App.css";
import AuthProvider from "./bloques/08-context-api/AuthProvider";
import AuthStatus from "./bloques/08-context-api/AuthStatus";

function App() {
  return (
    <main className="laboratorio">
      <AuthProvider>
        <AuthStatus />
      </AuthProvider>
    </main>
  );
}

export default App;
