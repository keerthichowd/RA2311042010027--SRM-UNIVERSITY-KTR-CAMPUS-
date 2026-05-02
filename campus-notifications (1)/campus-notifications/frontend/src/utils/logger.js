// utils/logger.js
// Same Log() signature as backend — consistency across the whole app.

async function Log(stack, level, pkg, message) {
  const time = new Date().toISOString();

  if (level === "error" || level === "fatal") {
    console.error(`[${time}] [${level.toUpperCase()}] [${pkg}] ${message}`);
  } else if (level === "warn") {
    console.warn(`[${time}] [${level.toUpperCase()}] [${pkg}] ${message}`);
  } else {
    console.log(`[${time}] [${level.toUpperCase()}] [${pkg}] ${message}`);
  }
}

export default Log;
