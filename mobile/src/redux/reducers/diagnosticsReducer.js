const initialState = {
  systemHealth: {},
  loading: false,
  error: null,
};

const diagnosticsReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_SYSTEM_HEALTH_SUCCESS':
      return { ...state, systemHealth: action.payload };
    default:
      return state;
  }
};

export default diagnosticsReducer;