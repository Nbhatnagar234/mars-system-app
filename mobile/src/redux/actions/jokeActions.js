// Joke Generator Redux Actions
export const fetchAdvice = () => async (dispatch) => {
  dispatch({ type: 'FETCH_ADVICE_START' });
  try {
    const response = await fetch('https://api.adviceslip.com/advice');
    const data = await response.json();
    dispatch({ type: 'FETCH_ADVICE_SUCCESS', payload: data.slip.advice });
  } catch (error) {
    dispatch({ type: 'FETCH_ADVICE_ERROR', payload: error.message });
  }
};

export const fetchJoke = () => async (dispatch) => {
  dispatch({ type: 'FETCH_JOKE_START' });
  try {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');
    const data = await response.json();
    const joke = `${data.setup} ${data.punchline}`;
    dispatch({ type: 'FETCH_JOKE_SUCCESS', payload: joke });
  } catch (error) {
    dispatch({ type: 'FETCH_JOKE_ERROR', payload: error.message });
  }
};
