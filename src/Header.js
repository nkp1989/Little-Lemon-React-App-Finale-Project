import { Link, useNavigate } from 'react-router-dom';

function Header({ logo, restauranFood }) {
  const navigate = useNavigate();

  return (
    <header className="App-header">
      <div className="header-top">
        <img src={logo} alt="Little Lemon Logo" className="logo" />
        <nav>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#highlights">Menu</a></li>
            <li><Link to="/booking">Reservations</Link></li>
            <li><a href="#online-menu">Order Online</a></li>
            <li><a href="#login">Login</a></li>
          </ul>
        </nav>
      </div>
      <div className="header-bottom">
        <div className="header-content">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
          <button
            id="reservations"
            type="button"
            className="reserve-button"
            onClick={() => navigate('/booking')}
          >
            Reserve a table
          </button>
        </div>
        <img src={restauranFood} alt="Dish" className="header-bottom-image" />
      </div>
    </header>
  );
}

export default Header;
