import { Container, Navbar, Nav } from 'react-bootstrap'
import { Routes, Route, Link } from "react-router-dom";

import { Inicio } from './Componentes/Inicio';
import { Proveedores } from './Componentes/Proveedores';
import { Articulos } from './Componentes/Articulos';
import { Clientes } from './Componentes/Clientes';
import { Ventas } from './Componentes/Ventas';

import './App.css'

function App() {

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand as={Link} to="/">
            Sistema Comercial
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">Inicio</Nav.Link>
              <Nav.Link as={Link} to="/proveedores">Proveedores</Nav.Link>
              <Nav.Link as={Link} to="/articulos">Artículos</Nav.Link>
              <Nav.Link as={Link} to="/clientes">Clientes</Nav.Link>
              <Nav.Link as={Link} to="/ventas">Ventas</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Contenido según la ruta */}
      <Container className="mt-4">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/proveedores" element={<Proveedores />} />
          <Route path="/articulos" element={<Articulos />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/ventas" element={<Ventas />} />
        </Routes>
      </Container>
    </>
  )
}

export default App


