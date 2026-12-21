const key = "soleonearth-snake-game-storage-key-v1";

function get(initCb) {
  if (!localStorage.getItem(key)) {
    const val = initCb();
    update(JSON.stringify(val));
  }

  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    const val = initCb();
    update(JSON.stringify(val));
  }

  return JSON.parse(localStorage.getItem(key));
}

function update(val) {
  localStorage.setItem(key, JSON.stringify(val));
}

export { get, update };
