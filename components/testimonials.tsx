"use client"
import Carousel from "react-bootstrap/Carousel";

interface Testimonial {
    name: string;
    role: string;
    quote: string;
    imageUrl?: string;
}

const TestimonialsSection = () => {
    const testimonials: Testimonial[] = [
        {
            name: "Kiryu Kazuma",
            role: "3rd Chairman, Tojo Clan",
            quote: "This place is pretty neat.",
            imageUrl: "/images/testimonials/kiryu.jpg",
        },
        {
            name: "Kazuya Mishima",
            role: "CEO, G-Corporation",
            quote: "Quite effective",
            imageUrl: "/images/testimonials/kazuya.png",
        },
        {
            name: "Partitio Yellowil",
            role: "CEO, Partitio & Roque",
            quote: "This place is darn tootin', let me tell you that!",
            imageUrl: "/images/testimonials/partitio.jpg",
        },
    ];

    return (
        <section className="my-5">
            <h2 className="text-center mb-4">What Our Clients Say</h2>
            <Carousel fade interval={5000} className="w-75 mx-auto">
                {testimonials.map((testimonial, index) => (
                    <Carousel.Item key={index}>
                        <div className="d-flex flex-column align-items-center text-center p-4">
                            {testimonial.imageUrl && (
                                <img
                                    src={testimonial.imageUrl}
                                    alt={testimonial.name}
                                    className="rounded-circle mb-3"
                                    style={{ width: "100px", height: "100px", objectFit: "cover" }}
                                />
                            )}
                            <p className="lead fst-italic">"{testimonial.quote}"</p>
                            <h5 className="fw-bold mb-0">{testimonial.name}</h5>
                            <small
                                style={{
                                    color: "#dddddd",
                                    marginBottom: "12px",
                                    display: "block",
                                }}
                            >
                                {testimonial.role}
                            </small>
                        </div>
                    </Carousel.Item>
                ))}
            </Carousel>
        </section>
    );
};

export default TestimonialsSection;
