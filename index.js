import { registerRootComponent } from 'expo';

import App from './App.js';

// This is the line that fixes the error
registerRootComponent(App);