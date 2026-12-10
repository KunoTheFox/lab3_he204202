import React from 'react';
import { Badge, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function StudentCard({ student }) {
  return (
    <Card>
      <Card.Body className="d-flex flex-column justify-content-between">
        <div className="d-flex align-items-center">
          <img
            src="/logo192.png"
            alt={student.name}
            width={50}
            height={50}
            className="rounded-circle me-3"
          />
          <div>
            <div className="small">{student.id}</div>
            <div className="fw-bold">{student.name}</div>
            <div className="mt-1 d-flex align-items-center gap-1">
              <Badge>{student.major}</Badge>
              <span className="small">GPA: {student.gpa.toFixed(2)}</span>
            </div>
          </div>
        </div>
        <Link
          to={`/students/${student.id}`}
          className="btn btn-outline-primary btn-sm w-100 mt-3"
        >
          Details
        </Link>
      </Card.Body>
    </Card>
  );
}

export default StudentCard;