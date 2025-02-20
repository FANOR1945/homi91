const state = {
  users: [],
};

export function getState(key) {
  return state[key];
}

export function setState(key, value) {
  state[key] = value;
  console.log(`✅ Estado actualizado: ${key}`, state[key]);
}
