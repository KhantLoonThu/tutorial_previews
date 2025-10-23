import { Route, Routes } from "react-router-dom";
import { appRoutes, type AppRoute } from "./routes";
import TitleWrapper from "./components/TitleWrapper";

function renderRoutes(routes: AppRoute[]) {
  return routes.map(({ path, element: Component, children, title }) => (
    <Route
      key={path}
      path={path}
      element={
        <TitleWrapper title={title}>
          <Component />
        </TitleWrapper>
      }
    >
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
