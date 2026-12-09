// Central error handling: business/validation messages are shown to the user as-is,
// but database, network, provider and programming errors are logged and replaced
// by a generic message so internals never leak to the client.
const GENERIC = 'Something went wrong. Please try again.';

const SYSTEM_NAMES = /^(Mongo|Mongoose|MongoServer|MongoNetwork|MongoParse|Cast|Validator|DocumentNotFound|VersionError|Parallel|TypeError|ReferenceError|RangeError|SyntaxError|EvalError|URIError|AggregateError|FetchError|AbortError|TimeoutError|JsonWebToken|TokenExpired|NotBefore)/;
const SYSTEM_CODES = /^(E[A-Z]+|ERR_.*|UND_ERR.*)$/; // ECONNREFUSED, ETIMEDOUT, ERR_*, ...

function isSystemError(e) {
  if (!e || typeof e !== 'object') return true;
  if (e.expose === false) return true;
  if (e.expose === true) return false;
  if (SYSTEM_NAMES.test(String(e.name || ''))) return true;
  if (typeof e.code === 'string' && SYSTEM_CODES.test(e.code)) return true;
  if (typeof e.code === 'number') return true; // Mongo error codes e.g. 11000
  if (e.http_code || e.reason || e.syscall || e.errno) return true; // cloudinary / node system errors
  return false;
}

// Returns { status, message } safe to send to a client.
function publicError(e, fallbackStatus = 400) {
  if (!isSystemError(e)) {
    return { status: Number(e.status) >= 400 && Number(e.status) < 600 ? Number(e.status) : fallbackStatus, message: String(e.message || GENERIC) };
  }
  if (e && e.code === 11000) return { status: 409, message: 'This record already exists.' };
  if (e && (e.name === 'CastError' || e.name === 'ValidationError')) return { status: 400, message: 'Invalid request. Please check your input and try again.' };
  return { status: 500, message: GENERIC };
}

function sendError(res, e, fallbackStatus = 400) {
  const { status, message } = publicError(e, fallbackStatus);
  if (status >= 500) console.error('Request failed:', e && e.stack ? e.stack : e);
  if (res.headersSent) return;
  res.status(status).json({ error: message });
}

module.exports = { GENERIC, isSystemError, publicError, sendError };
