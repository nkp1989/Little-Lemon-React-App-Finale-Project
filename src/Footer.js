import React from 'react';
import { Link } from 'react-router-dom';

function Footer({ restaurant }) {
  return React.createElement(
    'footer',
    { className: 'footer' },
    React.createElement(
      'div',
      { className: 'footer-logo' },
      React.createElement('img', {
        src: restaurant,
        alt: 'Little Lemon restaurant',
        className: 'footer-logo-image'
      })
    ),
    React.createElement(
      'nav',
      { className: 'footer-nav' },
      React.createElement('h3', { className: 'footer-nav-title' }, 'Navigation'),
      React.createElement('a', { href: '/' }, 'Home'),
      React.createElement('a', { href: '/about' }, 'About'),
      React.createElement('a', { href: '/menu' }, 'Menu'),
      React.createElement(Link, { to: '/booking' }, 'Reservations'),
      React.createElement('a', { href: '/order-online' }, 'Order Online'),
      React.createElement('a', { id: 'login', href: '/login' }, 'Login')
    ),
    React.createElement(
      'div',
      { className: 'footer-contact' },
      React.createElement('h3', { className: 'footer-contact-title' }, 'Contact Us'),
      React.createElement('p', null, 'Address: 123 Main St, Chicago, IL'),
      React.createElement('p', null, 'Email: info@littlelemon.com'),
      React.createElement('p', null, 'Phone: 123-456-7890')
    ),
    React.createElement(
      'div',
      { className: 'footer-social' },
      React.createElement('h3', { className: 'footer-social-title' }, 'Social Media Links'),
      React.createElement('a', { href: 'https://facebook.com' }, 'Facebook'),
      React.createElement('a', { href: 'https://instagram.com' }, 'Instagram'),
      React.createElement('a', { href: 'https://twitter.com' }, 'Twitter')
    )
  );
}

export default Footer;