const initialState = {
  currentJoke: null,
  jokeHistory: [],
  loading: false,
  error: null,
};

const jokeReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_ADVICE_START':
    case 'FETCH_JOKE_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_ADVICE_SUCCESS':
    case 'FETCH_JOKE_SUCCESS':
      const newJoke = {
        id: Date.now(),
        text: action.payload,
        timestamp: new Date().toLocaleTimeString(),
      };
      return {
        ...state,
        currentJoke: newJoke,
        jokeHistory: [newJoke, ...state.jokeHistory.slice(0, 9)],
        loading: false,
      };
    case 'FETCH_ADVICE_ERROR':
    case 'FETCH_JOKE_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'CLEAR_HISTORY':
      return { ...state, jokeHistory: [] };
    default:
      return state;
  }
};

export default jokeReducer;
