import React from 'react';
import { Card, Col, Container, Form, Row } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import Pagination from '../components/Pagination';
import StudentCard from '../components/StudentCard';
import students from '../data/student';

const STUDENTS_PER_PAGE = 5;

function Students() {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';
  const major = searchParams.get('major') || '';
  const sort = searchParams.get('sort') || '';
  const pageParam = Number(searchParams.get('page')) || 1;

  function updateParams(newKeyword, newMajor, newSort, newPage) {
    const nextParams = {};

    if (newKeyword !== '') {
      nextParams.keyword = newKeyword;
    }
    if (newMajor !== '') {
      nextParams.major = newMajor;
    }
    if (newSort !== '') {
      nextParams.sort = newSort;
    }
    if (newPage > 1) {
      nextParams.page = String(newPage);
    }

    setSearchParams(nextParams);
  }

  const normalizedKeyword = keyword.trim().toLowerCase();
  const filteredStudents = students.filter((student) => {
    const matchesName = student.name.toLowerCase().includes(normalizedKeyword);
    const matchesMajor = major === '' || student.major === major;
    return matchesName && matchesMajor;
  });

  const sortedStudents = [...filteredStudents];
  if (sort === 'asc') {
    sortedStudents.sort((a, b) => a.gpa - b.gpa);
  } else if (sort === 'desc') {
    sortedStudents.sort((a, b) => b.gpa - a.gpa);
  }

  const totalPages = Math.ceil(sortedStudents.length / STUDENTS_PER_PAGE);
  const currentPage =
    totalPages > 0 ? Math.min(Math.max(pageParam, 1), totalPages) : 1;
  const startIndex = (currentPage - 1) * STUDENTS_PER_PAGE;
  const paginatedStudents = sortedStudents.slice(
    startIndex,
    startIndex + STUDENTS_PER_PAGE
  );

  return (
    <Container className="my-4">
      <Card className="p-3 mb-4">
        <Row className="g-3 align-items-center">
          <Col md={4}>
            <Form.Control
              type="text"
              placeholder="Search by name..."
              value={keyword}
              onChange={(e) => updateParams(e.target.value, major, sort, 1)}
            />
          </Col>
          <Col md={3}>
            <Form.Select
              value={major}
              onChange={(e) => updateParams(keyword, e.target.value, sort, 1)}
            >
              <option value="">All Majors</option>
              <option value="SE">SE</option>
              <option value="BA">BA</option>
              <option value="MC">MC</option>
            </Form.Select>
          </Col>
          <Col md={3}>
            <Form.Select
              value={sort}
              onChange={(e) => updateParams(keyword, major, e.target.value, 1)}
            >
              <option value="">Default</option>
              <option value="asc">Low to High</option>
              <option value="desc">High to Low</option>
            </Form.Select>
          </Col>
          <Col md={2} className="text-md-end text-muted">
            Total: {sortedStudents.length} students
          </Col>
        </Row>
      </Card>

      {paginatedStudents.length === 0 ? (
        <p className="text-center text-muted my-5">No students found.</p>
      ) : (
        <Row className="g-3">
          {paginatedStudents.map((student) => (
            <Col key={student.id} md={4} sm={6}>
              <StudentCard student={student} />
            </Col>
          ))}
        </Row>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(newPage) => updateParams(keyword, major, sort, newPage)}
      />
    </Container>
  );
}

export default Students;