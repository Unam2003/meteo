import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Container, Card, Button, Row, Col, Spinner } from "react-bootstrap";

const Details = function () {
  const { cityAttuale } = useParams();
  const navigate = useNavigate();
  const [weatherData, setWeatherData] = useState(null);

  const getWeather = function () {
    const myURL = `https://api.openweathermap.org/data/2.5/weather?q=${cityAttuale},&appid=9d5e12f3b03b25e32b54a348e1a79218`;

    fetch(myURL)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Errore nel recupero dati");
      })
      .then((data) => {
        setWeatherData(data);
      })
      .catch((err) => {
        console.error("Errore fetch dettagli:", err);
      });
  };

  useEffect(() => {
    if (cityAttuale) {
      getWeather();
    }
  }, [cityAttuale]);

  return (
    <Container className="mt-5">
      <Button variant="outline-dark" onClick={() => navigate("/")} className="mb-4">
        Indietro
      </Button>
      <Row>
        <Col md={6} className="mx-auto">
          <Card className="text-white bg-dark shadow">
            {weatherData ? (
              <>
                <Card.Title className="fs-2 text-center">Analisi Meteo - {weatherData.name}</Card.Title>
                <Card.Body className="p-4">
                  <Row className="g-4">
                    <Col xs={6} className="text-center">
                      <div className="text-secondary fw-bold mb-1">Percepita</div>
                      <div className="fs-3 ">
                        <i className="bi bi-thermometer-half me-2"></i>
                        {Math.round(weatherData.main.temp - 273.15)}°C
                      </div>
                    </Col>

                    <Col xs={6} className="text-center">
                      <div className="text-secondary fw-bold mb-1">Umidità</div>
                      <div className="fs-3">
                        <i className="bi bi-moisture me-2"></i>
                        {weatherData.main.humidity}%
                      </div>
                    </Col>

                    <Col xs={6} className="text-center">
                      <div className="text-secondary fw-bold mb-1">Vento</div>
                      <div className="fs-3 fw-light">
                        <i className="bi bi-wind me-2"></i>
                        {weatherData.wind.speed} <span className="fs-6">m/s</span>
                      </div>
                    </Col>

                    <Col xs={6} className="text-center">
                      <div className="text-secondary fw-bold mb-1">Visibilità</div>
                      <div className="fs-3 fw-light">
                        <i className="bi bi-eye me-2"></i>
                        {weatherData.visibility / 1000} <span className="fs-6">km</span>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </>
            ) : (
              <Container className="text-center mt-5">
                <Spinner animation="border" variant="primary" />
                <p>Caricamento...</p>
              </Container>
            )}
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Details;
