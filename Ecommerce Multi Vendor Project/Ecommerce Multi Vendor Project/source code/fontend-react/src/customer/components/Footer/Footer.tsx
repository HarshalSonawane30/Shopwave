import React from 'react'

const Footer = () => {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'footer',
      { className: 'mt-20 p-20 bg-gray-800 text-white py-4' },
      React.createElement(
        'div',
        { className: 'container mx-auto px-4' },
        React.createElement(
          'div',
          { className: 'flex flex-wrap justify-between items-center' },
          React.createElement(
            'div',
            { className: 'text-center md:text-left' },
            React.createElement('h5', { className: 'text-lg font-semibold' }, 'Shopwave'),
            React.createElement(
              'p',
              { className: 'text-sm mt-2' },
              `© ${new Date().getFullYear()} Shopwave. All rights reserved.`,
            ),
          ),
          React.createElement(
            'div',
            { className: 'text-center mt-4 md:mt-0' },
            React.createElement(
              'ul',
              { className: 'flex justify-center space-x-4' },
              ...['Home', 'About', 'Services', 'Contact'].map((label) =>
                React.createElement(
                  'li',
                  { key: label },
                  React.createElement('a', { href: '/', className: 'hover:underline' }, label),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  )
}

export default Footer