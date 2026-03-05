export function logInfo(message: string, meta?: Record<string, unknown>) {
  if (__DEV__) {
    // Keep logging simple in scaffold stage.
    console.log('[INFO]', message, meta ?? {});
  }
}
