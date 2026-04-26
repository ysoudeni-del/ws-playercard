import React from "react";
import Card from "react-bootstrap/Card";

import ReactStarsImport from "react-stars";

const ReactStars = ReactStarsImport.default;

const sport = "Football";

function PlayerCard({ player, defaultProps = sport }) {
  return (
    <Card style={{ width: "18rem", margin: "10px" }}>
      <Card.Img
        style={{ height: "250px", objectFit: "cover" }}
        variant="top"
        src={player.image}
      />

      <Card.Body>
        <Card.Title>{player.name}</Card.Title>

        <Card.Text>
          Team: {player.team} <br />
          Nationality: {player.nationality} <br />
          Jersey Number: {player.jerseyNumber} <br />
          Age: {player.age} <br />
          Rate: {player.rate} <br />
        </Card.Text>
        {/* <ReactStars edit={false} count={5} value={player.rate} half={false} size={30} color2={"#ffd700"} /> */}
        <ReactStars count={5} size={24} color2={"#ffd700"} />
      </Card.Body>
    </Card>
  );
}

export default PlayerCard;
