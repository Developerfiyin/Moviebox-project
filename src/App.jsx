import { useState } from "react";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return <>onClick={() => setCount((count) => count + 1)}</>;
}

export default App;
