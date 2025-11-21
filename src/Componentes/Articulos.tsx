import React from "react";
import { Card } from "react-bootstrap";

export const Articulos : React.FC = () => {
  return (
    <Card>
      <Card.Body>
        <Card.Title>Artículos</Card.Title>
        <Card.Text>
          Aquí iría la gestión de artículos: productos, stock, categorías, etc.
        </Card.Text>
      </Card.Body>
    </Card>
  );
};
