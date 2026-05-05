import {createStore} from 'redux';
import {todoreducer} from './reducer.jsx';

const store = createStore(todoreducer);

export default store;
