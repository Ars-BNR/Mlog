import MarketPage from "../Component/MarketPage/MarketPage";
import RequestPage from "../Component/RequestPage/RequestPage";
import BalancePage from "../Component/BalancePage/BalancePage";


export const routesList = [
  { path: "/market", element: <MarketPage /> },
  { path: "/request", element: <RequestPage /> },
  { path: "/balance", element: <BalancePage /> },
];