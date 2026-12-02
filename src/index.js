import { createRoot } from 'react-dom/client';
import 'bootswatch/dist/lux/bootstrap.min.css';
import { App } from './App.js';
import { h } from './components/ui.js';
import './styles/global.css';
import './styles/components.css';
import './styles/responsive.css';

createRoot(document.getElementById('root')).render(h(App));
