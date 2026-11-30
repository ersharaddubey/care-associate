export const tasks = new Map();
export const defineTask = (name, fn) => { tasks.set(name, fn); };
export const isTaskRegisteredAsync = async (name) => tasks.has(name);