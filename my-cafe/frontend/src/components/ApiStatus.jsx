function ApiStatus({ loading, error, onRetry }) {
  if (loading) {
    return <p className="api-status" role="status">Gathering the good things…</p>
  }

  if (error) {
    return (
      <div className="api-status api-status-error" role="alert">
        <p>{error}</p>
        <button className="button" type="button" onClick={onRetry}>Try again</button>
      </div>
    )
  }

  return null
}

export default ApiStatus
