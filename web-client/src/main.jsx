import './web.css';
import { AppRegistry } from 'react-native';
import App from '../../mobile-app/App.js';

AppRegistry.registerComponent('CareAssociate', () => App);
AppRegistry.runApplication('CareAssociate', { rootTag: document.getElementById('root') });