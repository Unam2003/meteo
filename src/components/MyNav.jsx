import { Button, Container, Form, Nav, Navbar } from "react-bootstrap";
import { useState } from "react";
import { Link } from "react-router-dom";

const MyNav = function ({ onSearch }) {
  const [inputValue, setInputValue] = useState("");
  const handleSubmit = function (e) {
    e.preventDefault();
    if (inputValue) {
      onSearch(inputValue);
    }
  };
  return (
    <Navbar expand="sm" bg="primary" data-bs-theme="dark">
      <Container fluid>
        <Navbar.Brand href="/">
          <img src="https://www.svgrepo.com/show/502423/weather.svg" alt="logo" width={40} />
          ManuMeteo
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto my-2 my-lg-0" style={{ maxHeight: "100px" }} navbarScroll>
            <Link to="/" className={location.pathname === "/" ? "nav-link active" : "nav-link"}>
              Home
            </Link>
          </Nav>
          <Form className="d-flex" onSubmit={handleSubmit}>
            <Form.Control
              type="search"
              placeholder="Cerca città.."
              className="me-2"
              aria-label="Search"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <Button variant="light" type="submit">
              Cerca
            </Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MyNav;
