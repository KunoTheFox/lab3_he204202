import React from 'react';
import { Card, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import students from '../data/student';

function Home() {
  const totalStudents = students.length;
  const seCount = students.filter((s) => s.major === 'SE').length
  const baCount = students.filter((s) => s.major === 'BA').length
  const mcCount = students.filter((s) => s.major === 'MC').length

  return (
    <Container className="my-5">
      <Card className=" text-center p-4 border-0">
        <Card.Body>
          <h1 className="fw-bold mb-2"> Student Management System </h1>
          <p className="text-muted fs-5 mb-4">
            Manage and explore student information easily
          </p>

          <Row className="g-3 mb-4">
            <Col md={3}>
              <Card className="h-100 p-3">
                <div>🧑‍🎓Total Students</div>
                <div className="fs-2 fw-bold mt-1">{totalStudents}</div>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="h-100 p-3">
                <div >🌱SE</div>
                <div className="fs-2 fw-bold mt-1">{seCount}</div>
              </Card>
            </Col>

            <Col md={3} >
              <Card className="h-100 p-3">
                <div>📝BA</div>
                <div className="fs-2 fw-bold mt-1">{baCount}</div>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="h-100 p-3">
                <div>👑 MC</div>
                <div className="fs-2 fw-bold mt-1">{mcCount}</div>
              </Card>
            </Col>
          </Row>

          <Link to="/students" className="btn btn-primary btn-lg"> ≡ View Student List </Link>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Home;