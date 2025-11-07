import { useMemo, useState } from "react";
import { Container, Row, Col, Form, Accordion } from "react-bootstrap";

const kb = [
  {
    category: "Web Development",
    topics: ["HTML", "CSS", "JavaScript", "responsive design"],
    miniProject: "Personal portfolio website",
  },
  {
    category: "Python Programming",
    topics: ["Python syntax", "control structures", "functions", "file handling"],
    miniProject: "Calculator or To-Do App",
  },
  {
    category: "Data Science",
    topics: ["NumPy", "Pandas", "data cleaning", "analysis techniques"],
    miniProject: "Dataset analysis",
  },
  {
    category: "Digital Marketing",
    topics: ["SEO", "social media strategy", "email marketing tools"],
    miniProject: "End-to-end digital marketing plan",
  },
  {
    category: "Graphic Design",
    topics: ["Design principles", "Canva", "Photoshop"],
    miniProject: "Social media post design series",
  },
];

const KnowledgeBase = () => {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return kb;
    const q = query.toLowerCase();
    return kb.filter((item) =>
      item.category.toLowerCase().includes(q) ||
      item.topics.some((t) => t.toLowerCase().includes(q)) ||
      item.miniProject.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h1>Knowledge Base</h1>
          <p className="text-muted">
            SearchArticles skill: Type a keyword to filter verified LMS topics and mini projects.
          </p>
          <Form.Control
            type="text"
            placeholder="Search topics, categories, or mini projects..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </Col>
      </Row>

      <Row>
        <Col>
          <Accordion alwaysOpen>
            {filtered.map((item, idx) => (
              <Accordion.Item eventKey={String(idx)} key={item.category}>
                <Accordion.Header>{item.category}</Accordion.Header>
                <Accordion.Body>
                  <p>
                    <strong>Topics:</strong> {item.topics.join(", ")}
                  </p>
                  <p>
                    <strong>Mini Project:</strong> {item.miniProject}
                  </p>
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </Col>
      </Row>
    </Container>
  );
};

export default KnowledgeBase;
