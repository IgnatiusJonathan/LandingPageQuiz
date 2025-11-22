"use client";
import { Container, Row, Col, Button } from "react-bootstrap";

export default function CTABanner() {
    return (
        <section className="cta-banner text-center py-5">
            <Container>
                <Row>
                    <Col md={12}>
                        <h2 className="fw-bold mb-3">Ready to Get Started?</h2>
                        <p className="lead mb-4">
                            Contact us today!
                        </p>
                        <Button href="#contact" variant="info" size="lg">
                            Contact Us
                        </Button>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}
