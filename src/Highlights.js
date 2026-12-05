import React from 'react';

function Highlights({ greekSalad, bruchetta, lemonDessert }) {
  const highlightsData = [
    {
      id: 1,
      name: 'Greek Salad',
      description: 'The famous greek salad of crispy lettuce, peppers, olives, and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
      price: '$12.99',
      imageUrl: greekSalad,
    },
    {
      id: 2,
      name: 'Bruschetta',
      description: 'Our Bruschetta is made from grilled bread that has been smeared in garlic and seasoned with salt and olive oil.',
      price: '$5.99',
      imageUrl: bruchetta,
    },
    {
      id: 3,
      name: 'Lemon Dessert',
      description: 'This comes straight from grandma’s recipe book, every last ingredient has been sourced and is as authentic as can be imagined.',
      price: '$5.00',
      imageUrl: lemonDessert,
    }
  ];

  return (
    <section id="highlights" className="highlights">
      <div className="highlights-header">
        <h2>Weekly Specials</h2>
        <button id="online-menu" onClick={() => window.location.href = '/order-online'}>Online Menu</button>
      </div>
      <div className="highlights-scroll">
        {highlightsData.map((dish) => (
          <div key={dish.id} className="highlight-item" onClick={() => window.location.href = '/order-online'}>
            <img src={dish.imageUrl} alt={dish.name} />
            <div className="dish-title-row">
              <h3>{dish.name}</h3>
              <p className="dish-price">{dish.price}</p>
            </div>
            <p>{dish.description}</p>
            <button className="delivery-button" onClick={(e) => {
              e.stopPropagation();
              window.location.href = '/order-online';
            }}>
              Order for delivery
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Highlights;