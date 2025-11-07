import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <Container className="px-4">
        <Row>
          <Col xs={12} className="mb-3">
            <h5 className="mb-2">LMS Platform</h5>
            <p className="mb-1">Assistant trained exclusively on the LMS knowledge base.</p>
            <div className="d-flex gap-3">
              <Link to="/">Home</Link>
              <Link to="/kb">Knowledge Base</Link>
            </div>
          </Col>
        </Row>
        <Row className="text-center">
          <hr />
          <p className="fw-bold mt-3">LMS Platform</p>
          <p>Copyright © {currentYear}</p>
        </Row>
      </Container>
    </footer>
  );
};
export default Footer;
