import React from "react";
import { useState } from "react";
import { Card, Button } from "react-bootstrap";

export const Proveedores: React.FC = () => {
  const [titulo, setTitulo] = useState<string>("Proveedores");

  const cambiarTitulo = () => {
    setTitulo((tituloActual) =>
      tituloActual === "Proveedores"
        ? "Gestión de Proveedores"
        : "Proveedores"
    );
  };

  return (
    <Card>
      <Card.Body>
        <Card.Title>{titulo}</Card.Title>
        <Card.Text>
          Aquí iría la gestión de proveedores: registro, listado, edición, etc.
        </Card.Text>
        <Button variant="primary" onClick={cambiarTitulo}>
          Cambiar título
        </Button>
      </Card.Body>
    </Card>
  );
};


