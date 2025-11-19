import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Damilare Samuel</span>{" "}
            from <span className="purple">Lagos, Nigeria</span>.
            <br />
            I’m currently working as a{" "}
            <span className="purple">Freelance Software Developer</span> at{" "}
            <span className="purple">Fiver & upwork</span>.
            <br />I hold an Integrated B.Tech. (Btech) in{" "}
            <span className="purple">Industrial Mathematics</span> from{" "}
            <span className="purple">Federal University of Technology Akure</span>.
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games 🎮
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing Articles ✍️
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Places 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "It might be today.it might be tommorow or next tommorow!"{" "}
          </p>
          <footer className="blockquote-footer">Damilare</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
