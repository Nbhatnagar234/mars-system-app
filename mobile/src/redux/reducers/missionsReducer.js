const initialState = {
  missions: [],
  loading: false,
  error: null,
};

const missionsReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_MISSIONS_SUCCESS':
      return { ...state, missions: action.payload, loading: false };
    case 'FETCH_MISSIONS_ERROR':
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

export default missionsReducer;