// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import { TextEncoder } from 'util';

// React Router 7 needs TextEncoder, which the browser environment in Jest 27 does not provide.
Object.assign(global, { TextEncoder });
