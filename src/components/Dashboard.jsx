import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("access");

    axios
      .get("http://127.0.0.1:8000/api/protegido/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setMensaje(res.data.mensaje);
      })
      .catch((err) => {
        console.log("ERROR:", err);
      });
  }, []);

  return (
    <div className="container mt-5">
      <h2>Dashboard </h2>
      <p>{mensaje}</p>
    </div>
  );
}
export default Dashboard;