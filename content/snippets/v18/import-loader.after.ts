// @ts-expect-error TypeScript does not know this type.
import logo from './logo.svg' with { loader: 'text' };

// The text of the file is now part of the app.
document.body.insertAdjacentHTML('afterbegin', logo);
