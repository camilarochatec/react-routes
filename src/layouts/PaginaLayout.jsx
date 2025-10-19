import { Outlet } from "react-router";
import Header from "../components/Header";

const PaginaLayout = () => {
    return ( 
        <>
        <Header/>
        <div>
        <Outlet/>    
        </div>
        
        </>
     );
}
 
export default PaginaLayout;