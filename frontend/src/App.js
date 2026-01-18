import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const [token, setToken] = useState(null);

  const handleLogin = (jwt) => {
    setToken(jwt);
  };

  return (
    <div>
      {token ? <Dashboard token={token} /> : <Login onLogin={handleLogin} />}
    </div>
  );
}

export default App;
