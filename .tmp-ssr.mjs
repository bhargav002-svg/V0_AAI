import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './src/app/App.tsx';
console.log(renderToString(React.createElement(App)));
