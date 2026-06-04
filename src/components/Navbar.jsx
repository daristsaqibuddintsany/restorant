import {
  Navbar,
  Container,
  Nav
} from "react-bootstrap";

import { Link } from "react-router-dom";

function NavbarPublic() {
  return (
    <Navbar
      expand="lg"
      bg="dark"
      variant="dark"
    >
      <Container>

        <Navbar.Brand
          as={Link}
          to="/"
        >
          Restaurant
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>

          <Nav className="ms-auto">

            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>

            <Nav.Link as={Link} to="/menu">
              Menu
            </Nav.Link>

            <Nav.Link as={Link} to="/about">
              Cart
            </Nav.Link>

          </Nav>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default NavbarPublic;