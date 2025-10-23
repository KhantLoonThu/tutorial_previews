import { Route, Routes } from "react-router-dom";
import { appRoutes } from "./routes";

function renderRoutes(routes: typeof appRoutes) {
  return routes.map(({ path, element: Component, children }) => (
    <Route key={path} path={path} element={<Component />}>
      {children && renderRoutes(children)}
    </Route>
  ));
}

function App() {
  return (
    <>
      <Routes>{renderRoutes(appRoutes)}</Routes>
    </>
  );
}

export default App;
