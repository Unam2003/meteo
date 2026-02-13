import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = function ({ nomeCittà }) {
  const navigate = useNavigate();
  const [weatherData, setWeatherData] = useState(null);

  const cityAttuale = nomeCittà || "Catania";

  let cardImage = "";
  let weatherIcon = "";

  if (weatherData) {
    const tempo = weatherData.weather[0].main;

    if (tempo === "Clear") {
      cardImage = "https://images.icon-icons.com/1370/PNG/512/if-weather-3-2682848_90785.png";
      weatherIcon = "bi bi-brightness-high ms-2";
    } else if (tempo === "Clouds") {
      cardImage = "https://images.icon-icons.com/1370/PNG/512/if-weather-2-2682849_90781.png";
      weatherIcon = "bi bi-cloud ms-2";
    } else if (tempo === "Rain" || tempo === "Drizzle") {
      cardImage = "https://images.icon-icons.com/1370/PNG/512/if-weather-6-2682845_90770.png";
      weatherIcon = "bi bi-cloud-drizzle ms-2";
    } else if (tempo === "Thunderstorm") {
      cardImage = "https://icon-icons.com/it/icona/meteo-tempesta-nuvoloso-pioggia-piovoso-thunderbolt/90774";
      weatherIcon = "bi bi-cloud-lightning ms-2";
    } else if (tempo === "Snow") {
      cardImage = "https://images.icon-icons.com/1370/PNG/512/if-weather-28-2682823_90764.png";
      weatherIcon = "bi bi-snow ms-2";
    }
  }

  const getWeather = function () {
    const myURL = `https://api.openweathermap.org/data/2.5/weather?q=${cityAttuale},&appid=9d5e12f3b03b25e32b54a348e1a79218`;

    fetch(myURL)
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error("Errore nel recupero dati");
        }
      })
      .then((wheaterAPI) => {
        console.log("Dati Recuperati", wheaterAPI);
        setWeatherData(wheaterAPI);
      })
      .catch((err) => {
        console.log("errore", err);
      });
  };

  useEffect(() => {
    getWeather();
  }, [nomeCittà]);
  return (
    <Container>
      <div className="text-center mt-2">
        <h1>Meteo di {cityAttuale}</h1>
      </div>
      <Row className="justify-content-center">
        <Col className="text-center mt-4">
          <Card className="mx-auto p-5" style={{ width: "25rem", background: "#5ebefd" }}>
            <Card.Img variant="top" src={cardImage} />
            <Card.Body>
              {weatherData ? (
                <div>
                  <Card.Title className="fs-2">
                    {weatherData.name} {Math.round(weatherData.main.temp - 273.15)}°C
                  </Card.Title>
                  <Card.Text className="text-capitalize">
                    {weatherData.weather[0].main} <i className={weatherIcon}></i>
                  </Card.Text>
                </div>
              ) : (
                <Container className="text-center mt-5">
                  <Spinner animation="border" variant="primary" />
                  <p>Caricamento...</p>
                </Container>
              )}
              <Button variant="light" className="mt-3 fw-bold" onClick={() => navigate(`/details/${cityAttuale}`)}>
                Dettagli
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
export default Home;
