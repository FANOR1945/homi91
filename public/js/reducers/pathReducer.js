// pathReducer.js

import { setCurrentPath } from '../actions/index.js';

// pathReducer.js
export const initialPathState = {
  currentPath: localStorage.getItem('currentPath') || window.location.pathname,
};

const pathReducer = (state = initialPathState, action) => {
  switch (action.type) {
    case 'SET_CURRENT_PATH':
      setCurrentPath(action.payload);

    default:
      return state;
  }
};

export default pathReducer;
