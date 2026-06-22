import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import missionsReducer from './reducers/missionsReducer';
import diagnosticsReducer from './reducers/diagnosticsReducer';
import projectsReducer from './reducers/projectsReducer';

const rootReducer = combineReducers({
  missions: missionsReducer,
  diagnostics: diagnosticsReducer,
  projects: projectsReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));
export default store;