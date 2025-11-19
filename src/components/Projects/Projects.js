import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";
import emotion from "../../Assets/Projects/emotion.png";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import suicide from "../../Assets/Projects/suicide.png";


function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Real Estate E-commerce website"
              description="A complete E-commerce Real estate web app with functionalities such as; Add, remove, udate an delete  listsings. This apps also allows user to be authenticated
              and it allows authenticated users to be able to add listings, delete listings and update listings, while unauthenticated users
              can contact landlords via email."
              ghLink="https://github.com/AndreD17/Estate-ecom-MERN"
              demoLink="https://estate-ecom-mern.onrender.com"              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Shopper Ecommerce Website"
              description="This is a Node.js + Express + MongoDB backend for an ecommerce application. It provides APIs for managing products, user authentication, carts, and image uploads."
              ghLink="https://github.com/AndreD17/Ecommerce-project-backend"
              demoLink="https://ecommerce-project1-cfyh.onrender.com/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title=" Task Manager App"
              description="A robust backend API for managing tasks. Built with Node.js, Express, Sequelize, and PostgreSQL. It supports user authentication and full CRUD operations on tasks, along with scheduled email notifications for due tasks."
              ghLink="https://github.com/AndreD17/Task-manager-backend"
              demoLink="https://task-manager-frontend-8nkw.onrender.com/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title=" To-Do List App in C"
              description="A simple command-line To-Do List Application written in C that allows users to:"
              ghLink="https://github.com/AndreD17/To-do"             
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={suicide}
              isBlog={false}
              title="Number Guessing Game! in C"
              description="Welcome to the Number Guessing Game! In this game, you will attempt to guess a randomly generated number within a specified range.
              The game provides feedback on whether your guess is too high or too low, and continues until you guess the number correctly."
              ghLink="https://github.com/AndreD17/HashAPI"
              />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotion}
              isBlog={false}
              title="Hashtable API"
              description="This is a simple Hashtable API built using Node.js and Express.js. It allows users to register usernames, check if a username exists, 
              remove usernames, and retrieve all registered usernames using a custom SimpleHashSet class.."
              ghLink="https://github.com/AndreD17/HashAPI"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
