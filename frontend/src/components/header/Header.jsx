import { Navbar, Nav, Container } from "react-bootstrap";

const Header = () => {
  // Minimal LMS header

  return (
    <header>
      <Navbar
        bg="light"
        data-bs-theme="light"
        className="border-bottom pt-0"
      >
        <Container className="d-flex justify-content-between align-items-center py-2">
          <Navbar.Brand href="/" className="m-0 fw-bold">
            LMS Platform
          </Navbar.Brand>
          <Nav className="fw-bold">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/kb">Knowledge Base</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
