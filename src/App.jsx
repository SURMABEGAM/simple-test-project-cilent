import { Suspense } from "react";
import "./App.css";
import User from "./components/User";

function App() {
  const usersPromise = fetch("http://localhost:3000/user").then((res) =>
    res.json(),
  );

  return (
    <div>
      <h1>My test project</h1>

      <Suspense fallback={<p>Loading users...</p>}>
        <User usersPromise={usersPromise} />
      </Suspense>
    </div>
  );
}

export default App;
