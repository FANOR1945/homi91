// sidebarSlice.js
const initialState = {
  isOpen: false,
};

const drawerReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'OPEN_SIDEBAR':
      return { ...state, isOpen: true };
    case 'CLOSE_SIDEBAR':
      return { ...state, isOpen: false };
    case 'TOGGLE_SIDEBAR':
      return { ...state, isOpen: !state.isOpen };
    default:
      return state;
  }
};

export default drawerReducer;
