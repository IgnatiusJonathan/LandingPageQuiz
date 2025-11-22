"use client";
import { Container, Row, Col } from "react-bootstrap";

export default function StatsSection() {
    const stats = [
        { number: "15000+", label: "Projects Completed" },
        { number: "90+", label: "Clients Worldwide" },
        { number: "5 Stars", label: "Average Rating" },
        { number: "99.9%", label: "Client Satisfaction" },
    ];

    return (
        <section className="py-5 my-5 bg-dark text-light">
            <Container>
                <Row className="text-center g-4">
                    {stats.map((stat, index) => (
                        <Col key={index} xs={6} md={3}>
                            <h2 className="fw-bold">{stat.number}</h2>
                            <p className="mb-0 text-secondary">{stat.label}</p>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}
