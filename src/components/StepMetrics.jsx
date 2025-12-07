import React from 'react'

const StepMetrics = ({ flowData, metrics, selectedStep, onStepSelect }) => {
  // If flowData is available, use it to filter and align metrics
  if (!flowData || !flowData.steps || flowData.steps.length === 0) {
    // Fallback to original display if no flow data
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {metrics.map((metric, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-2 hover:shadow-md transition-shadow bg-white">
            <div className="mb-2">
              <h3 className="text-xs font-semibold text-gray-800 truncate" title={metric.step}>{metric.step}</h3>
            </div>
            <div className="text-xs text-gray-600">No flow data available</div>
          </div>
        ))}
      </div>
    )
  }

  // Create a map of step labels to metrics for quick lookup
  const metricsMap = {}
  metrics.forEach(metric => {
    metricsMap[metric.step] = metric
  })

  // Calculate percentage helper
  const getPercentage = (value, total) => {
    if (!total || total === 0) return '0.0'
    return ((value / total) * 100).toFixed(1)
  }

  // Match flow steps with metrics and align horizontally
  const rowStyle = { margin: '20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '24px' }

  return (
    <div className="w-full overflow-auto bg-white" style={{ padding: '20px 0', minHeight: '150px' }}>
      <div className="min-w-max px-8">
        <div style={rowStyle}>
          {flowData.steps.map((step, index) => {
            const metric = metricsMap[step.label]
            const users = step.users || 0
            
            // If no metric found, show just the step info
            if (!metric) {
              return (
                <div key={step.id} style={{ minWidth: '140px', maxWidth: '160px' }}>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
                    <div className="text-xs font-semibold text-gray-800 mb-2">{step.label}</div>
                    <div className="text-xs text-gray-600 mb-1">Users</div>
                    <div className="text-sm font-bold text-gray-900">{users.toLocaleString()}</div>
                  </div>
                </div>
              )
            }

            // Calculate percentages based on users for this step
            const completionPercent = getPercentage(metric.nextLevel || 0, users)
            const dropPercent = getPercentage(metric.leftReasons?.drop || 0, users)
            const backToMenuPercent = getPercentage(metric.leftReasons?.backToMainMenu || 0, users)
            const transferPercent = getPercentage(metric.leftReasons?.transfer || 0, users)

            return (
              <div key={step.id} style={{ minWidth: '140px', maxWidth: '160px' }}>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
                  <div className="text-xs font-semibold text-gray-800 mb-2">{step.label}</div>
                  
                  {/* Users - Absolute Value */}
                  <div className="mb-2">
                    <div className="text-[10px] text-gray-600 mb-0.5">Users</div>
                    <div className="text-sm font-bold text-gray-900">{users.toLocaleString()}</div>
                  </div>

                  {/* Completion - Percentage */}
                  <div className="mb-1.5">
                    <div className="text-[10px] text-gray-600 mb-0.5">Completion</div>
                    <div className="text-xs font-bold text-green-600">{completionPercent}%</div>
                    <div className="text-[9px] text-gray-500 mt-0.5">({(metric.nextLevel || 0).toLocaleString()})</div>
                  </div>

                  {/* Drop - Percentage */}
                  <div className="mb-1.5">
                    <div className="text-[10px] text-gray-600 mb-0.5">Drop</div>
                    <div className="text-xs font-bold text-orange-600">{dropPercent}%</div>
                    <div className="text-[9px] text-gray-500 mt-0.5">({(metric.leftReasons?.drop || 0).toLocaleString()})</div>
                  </div>

                  {/* Back to Menu - Percentage */}
                  <div className="mb-1.5">
                    <div className="text-[10px] text-gray-600 mb-0.5">Back to Menu</div>
                    <div className="text-xs font-bold text-purple-600">{backToMenuPercent}%</div>
                    <div className="text-[9px] text-gray-500 mt-0.5">({(metric.leftReasons?.backToMainMenu || 0).toLocaleString()})</div>
                  </div>

                  {/* Transfer - Percentage */}
                  {(metric.leftReasons?.transfer || 0) > 0 && (
                    <div className="mb-1.5">
                      <div className="text-[10px] text-gray-600 mb-0.5">Transfer</div>
                      <div className="text-xs font-bold text-indigo-600">{transferPercent}%</div>
                      <div className="text-[9px] text-gray-500 mt-0.5">({(metric.leftReasons?.transfer || 0).toLocaleString()})</div>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default StepMetrics

