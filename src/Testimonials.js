import React from "react";

const testimonialsData = [
  { id: 1, name: 'Jessica', review: 'Beautiful atmosphere and excellent service!', rating: 5 },
  { id: 2, name: 'Richard', review: 'Delicious food and fast service.', rating: 4 },
  { id: 3, name: 'Bob', review: 'Will definitely be dining again!', rating: 5 },
];
export const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2>Testimonials</h2>
      <div className="testimonials-row">
        {testimonialsData.map(({ id, name, review, rating }) => (
          <div key={id} className="testimonial-item">
            <h3>{name}</h3>
            <p>{review}</p>
            <p>Rating: {rating} / 5</p>
          </div>
        ))}
      </div>
    </section>
  );
};