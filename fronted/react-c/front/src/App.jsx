import { BrowserRouter, Route, Routes } from "react-router-dom";

import Layout from "./components/layout/Layout";

import Delivery from "./pages/Delivery";
import FastSell from "./pages/FastSell";
import Tables from "./pages/Tables";

function App() {
    return (
        <BrowserRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<Tables />} />

                    <Route path="/domicilios" element={<Delivery />} />

                    <Route path="/venta-rapida" element={<FastSell />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
}

export default App;
