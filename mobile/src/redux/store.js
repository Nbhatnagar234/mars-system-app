import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import missionsReducer from './reducers/missionsReducer';
import diagnosticsReducer from './reducers/diagnosticsReducer';
import projectsReducer from './reducers/projectsReducer';
import jokeReducer from './reducers/jokeReducer';

const rootReducer = combineReducers({
  missions: missionsReducer,
  diagnostics: diagnosticsReducer,
  projects: projectsReducer,
  jokes: jokeReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));
export default store;
