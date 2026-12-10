import React from 'react';
import { Card, Col, Container, Row } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import students from '../data/student';

const MAJOR_LABELS = {
  SE: 'SE (Software Engineering)',
  BA: 'BA (Business Administration)',
  MC: 'MC (Multimedia Communication)',
};

function StudentDetail() {
  const { id } = useParams();
  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <Container className="my-5">
        <Card className="p-4 text-center">
          <h4 className="mb-3">Student with ID "{id}" not found.</h4>
          <div>
            <Link to="/students" className="btn btn-secondary">
              ← Back to Students
            </Link>
          </div>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Link to="/students" className="btn btn-outline-secondary btn-sm mb-3">
        ← Back to Students
      </Link>
      <Card className="p-4">
        <Row className="align-items-center g-4">
          <Col md={4} className="text-center">
            <img
              src="/logo192.png"
              alt={student.name}
              width={100}
              height={100}
              className="rounded-circle"
            />
          </Col>
          <Col md={8}>
            <h4 className="fw-bold mb-3">Student Information</h4>
            <Row className="mb-2">
              <Col sm={4} className="text-muted">
                Student ID:
              </Col>
              <Col sm={8} className="fw-semibold">
                {student.id}
              </Col>
            </Row>
            <Row className="mb-2">
              <Col sm={4} className="text-muted">
                Full Name:
              </Col>
              <Col sm={8} className="fw-semibold">
                {student.name}
              </Col>
            </Row>
            <Row className="mb-2">
              <Col sm={4} className="text-muted">
                Major:
              </Col>
              <Col sm={8}>{MAJOR_LABELS[student.major] || student.major}</Col>
            </Row>
            <Row>
              <Col sm={4} className="text-muted">
                GPA:
              </Col>
              <Col sm={8} className="fw-semibold">
                {student.gpa.toFixed(2)}
              </Col>
            </Row>
          </Col>
        </Row>
      </Card>
    </Container>
  );
}

export default StudentDetail;