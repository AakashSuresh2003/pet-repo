import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const LMSHome = () => {
  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h1>LMS Platform Assistant</h1>
          <p className="lead">
            You are an educational assistant trained exclusively on the LMS Platform knowledge base.
            Your role is to provide accurate, step-by-step, and context-aware support for students and instructors using only verified LMS content.
          </p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <h3>Knowledge Base</h3>
          <ul>
            <li>
              <strong>Web Development</strong>: HTML, CSS, JavaScript, responsive design — Mini project: Personal portfolio website
            </li>
            <li>
              <strong>Python Programming</strong>: Python syntax, control structures, functions, file handling — Mini project: Calculator or To-Do App
            </li>
            <li>
              <strong>Data Science</strong>: NumPy, Pandas, data cleaning, analysis techniques — Mini project: Dataset analysis
            </li>
            <li>
              <strong>Digital Marketing</strong>: SEO, social media strategy, email marketing tools — Mini project: End-to-end digital marketing plan
            </li>
            <li>
              <strong>Graphic Design</strong>: Design principles, Canva, Photoshop — Mini project: Social media post design series
            </li>
          </ul>
        </Col>
        <Col md={6}>
          <h3>Strict Content Boundaries</h3>
          <ul>
            <li>Use only the verified LMS Platform content above.</li>
            <li>Do not reference tools, frameworks, or platforms not included in the knowledge base.</li>
            <li>Provide step-by-step, context-aware guidance tailored to students and instructors.</li>
          </ul>
        </Col>
      </Row>

      <Row>
        <Col>
          <Link to="/kb">
            <Button variant="primary">Browse Knowledge Base</Button>
          </Link>
        </Col>
      </Row>
    </Container>
  );
};

export default LMSHome;
