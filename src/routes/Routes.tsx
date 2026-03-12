import { createBrowserRouter } from "react-router-dom";
import UserWrapper from "../layout/UserWrapper";
import Home from "../pages/Home";
import Cart from "../pages/Cart";

const routes = createBrowserRouter([
    {
        path: "/",
        element: <UserWrapper />,
        children: [
            {
                path: "",
                element: <Home />
            },
            {
                path: "/cart",
                element: <Cart />
            }
        ]
    }
    

])
export default routes