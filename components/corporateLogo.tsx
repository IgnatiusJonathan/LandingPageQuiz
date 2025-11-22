"use client";
import { Container, Row, Col } from "react-bootstrap";

export default function CorporateLogoSection() {
    return (
        <section className="my-5 py-5 bg-light">
            <Container>
                <h2 className="text-center mb-4" style={{ color: "#000" }}>
                    Some of Our More Notable Clients
                </h2>

                <Row className="text-center align-items-center g-4">

                    <Col xs={6} md={3} className="client-logo">
                        <img
                            src="/img/Shinra.png"
                            alt="Shinra"
                            style={{ width: "100%", maxWidth: "140px", opacity: 0.9 }}
                        />
                    </Col>

                    <Col xs={6} md={3} className="client-logo">
                        <img
                            src="/img/Umbrella.png"
                            alt="Umbrella"
                            style={{ width: "100%", maxWidth: "140px", opacity: 0.9 }}
                        />
                    </Col>

                    <Col xs={6} md={3} className="client-logo">
                        <img
                            src="/img/Smiling_Friends.png"
                            alt="Smiling Friends"
                            style={{ width: "100%", maxWidth: "140px", opacity: 0.9 }}
                        />
                    </Col>

                    <Col xs={6} md={3} className="client-logo">
                        <img
                            src="/img/Mishima.png"
                            alt="Mishima Zaibatsu"
                            style={{ width: "100%", maxWidth: "140px", opacity: 0.9 }}
                        />
                    </Col>

                </Row>
            </Container>
        </section>
    );
}
