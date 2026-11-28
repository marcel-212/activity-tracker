import { RouterProvider } from "react-router-dom";
import { router } from "./router/router";
import { useMeQuery } from "./api/endpoints/auth.api";

const App = () => {
        useMeQuery();

        return <RouterProvider router={router}/>
}
 
export default App;