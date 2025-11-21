import React from "react";
import { Card } from "react-bootstrap";

export const Inicio: React.FC = () => {
  return (
    <Card>
      <Card.Body>
        <Card.Title>Inicio</Card.Title>
        <Card.Text>
          Bienvenido al sistema comercial creado con React, Vite y React-Bootstrap.
        </Card.Text>
      </Card.Body>
    </Card>
  );
};


