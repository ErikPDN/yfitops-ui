import Provider from "./app/Providers";
import Router from "./app/router";

export default function App() {
  return (
    <Provider>
      <Router />
    </Provider>
  );
}
