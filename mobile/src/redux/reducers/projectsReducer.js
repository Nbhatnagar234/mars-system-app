const initialState = {
  projects: [],
  loading: false,
  error: null,
};

const projectsReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_PROJECTS_SUCCESS':
      return { ...state, projects: action.payload, loading: false };
    default:
      return state;
  }
};

export default projectsReducer;