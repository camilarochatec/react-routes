import { BrowserRouter, Route, Routes } from "react-router";
import Inicio from "../pages/Inicio";
import Produtos from "../pages/Produtos";
import PaginaLayout from "../layouts/PaginaLayout";
import NotFound from "../components/NotFound";
import SaibaMais from "../pages/saibaMais";

const Rotas = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<PaginaLayout />}>
                    <Route index element={<Inicio />} />
                    <Route path="/produtos" element={<Produtos />} />
                    <Route path="/saibaMais" element={<SaibaMais/>} />
                </Route>
                 <Route path="*" element={<NotFound />} />
             
            </Routes>
        </BrowserRouter>
    );
}

export default Rotas;