import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import Page from "./Component/Page/Page";
import MainPage from "./Component/MainPage/MainPage";
import {routesList} from "./router/index";
import './App.css';

function App() {
  return (
    <Routes>
          <Route path="/" element={<Page />}>
            <Route index element={<MainPage />} />
            {routesList.map((route) => (
              <Route
                path={route.path}
                element={route.element}
                key={route.path}
              />
            ))}
            <Route path="*" element={"Not Found"} />
          </Route>
        </Routes>
  );
}

export default App;
