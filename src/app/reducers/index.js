import { legacy_createStore as createStore } from 'redux';
import mainReducer from './main';

export default createStore(mainReducer);
