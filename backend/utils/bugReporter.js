const N8N_WEBHOOK_URL = 'http://localhost:5678/webhook/bug-analyzer';

const reportBug = async (error, req = {}) => {
  try {
    await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        error_message: error.message,
        stack_trace: error.stack,
        file: error.fileName || 'unknown',
        line: error.lineNumber || 'unknown',
        environment: process.env.NODE_ENV || 'development',
      }),
    });
  } catch (e) {
    console.error('Bug reporter failed:', e.message);
  }
};

module.exports = reportBug;