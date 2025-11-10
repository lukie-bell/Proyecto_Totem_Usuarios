//ESTE ES EL epprouter.jsx
import React, { useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import PageEmpleados from "../pages/PageEmpleados.jsx";
import Inicio from "../pages/Inicio";
import Autentificacion from "./login_empleados";
import PageRecibido from "../pages/PageRecibido";
import ABM from "../pages/ABM";

const AppRouter = ({ user, setUser }) => {
  const navigate = useNavigate();
  const { rol } = user || {};

  useEffect(() => {
    if (rol === "admins") navigate("/ABM");
    else if (rol === "preceptores") navigate("/Empleados");
  }, [rol, navigate]);


  return (
    <Routes>
      {/*rutas sin logeo */}
      <Route path="/" element={<Inicio />} />
      <Route path="/recibido" element={<PageRecibido />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRouter;