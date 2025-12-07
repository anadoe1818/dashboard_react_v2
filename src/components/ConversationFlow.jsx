import React, { useState, useEffect } from 'react'
import { ArcherContainer, ArcherElement } from 'react-archer'

const ConversationFlow = ({ skill, category1, category2, dateType, startDate, endDate, week, month, onFlowDataChange }) => {
  const [flowData, setFlowData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchFlowData = async () => {
      setLoading(true)
      setError(null)
      
      try {
        const filters = {
          skill: skill || '',
          category1: category1 || '',
          category2: category2 || '',
          dateType: dateType || '',
          startDate: startDate || '',
          endDate: endDate || '',
          week: week || '',
          month: month || ''
        }

        const response = await fetch('http://localhost:8000/api/filters/flow-data', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(filters)
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        setFlowData(data)
        if (onFlowDataChange) {
          onFlowDataChange(data)
        }
      } catch (err) {
        console.error('Error fetching flow data:', err)
        setError(err.message)
        setFlowData({ steps: [], bypassConnections: [], loopConnections: [] })
      } finally {
        setLoading(false)
      }
    }

    fetchFlowData()
  }, [skill, category1, category2, dateType, startDate, endDate, week, month])

  // FlowBox with dark red border and light grey background - matching the diagram
  const FlowBox = ({ label, users }) => {
    return (
      <div 
        className="
          bg-gray-100
          border-2 
          border-red-700
          rounded-lg
          px-3 py-2 
          shadow-md
          min-w-[140px]
          max-w-[160px]
          text-center
        "
      >
        <div className="font-bold text-sm text-gray-800 mb-1">
          {label}
        </div>
        <div className="text-xs font-semibold text-gray-700">
          Users: <span className="text-sm font-bold text-gray-900">{users.toLocaleString()}</span>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-red-700 mb-4"></div>
          <div className="text-gray-600 font-medium">Loading flow data...</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center max-w-md">
          <div className="text-red-600 mb-3 text-lg font-semibold">Error loading flow</div>
          <div className="text-sm text-gray-600 mb-2">{error}</div>
          <div className="text-xs text-gray-500">Make sure the Python backend server is running at http://localhost:8000</div>
        </div>
      </div>
    )
  }

  if (!flowData || !flowData.steps || flowData.steps.length === 0) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center">
          <div className="text-gray-500 font-medium">No flow data available</div>
          <div className="text-xs text-gray-400 mt-2">Try adjusting your filters</div>
        </div>
      </div>
    )
  }

  const { steps, bypassConnections = [], loopConnections = [], exitConnections = [] } = flowData

  // Build relations for each step
  const buildRelations = (stepId) => {
    const relations = []
    
    // Main flow: connect to next step
    const stepIndex = steps.findIndex(s => s.id === stepId)
    if (stepIndex < steps.length - 1) {
      relations.push({
        targetId: steps[stepIndex + 1].id,
        targetAnchor: 'left',
        sourceAnchor: 'right',
        style: { 
          strokeColor: '#6b7280', 
          strokeWidth: 1.5
        }
      })
    }
    
    // Loop connections (from this step)
    loopConnections
      .filter(loop => loop.from === stepId)
      .forEach(loop => {
        relations.push({
          targetId: loop.to,
          targetAnchor: 'left',
          sourceAnchor: 'left',
          style: { 
            strokeColor: '#6b7280', 
            strokeWidth: 1.5 
          },
          label: loop.label ? (
            <div style={{ marginTop: '-20px', backgroundColor: 'white', border: '1px solid #d1d5db', borderRadius: '4px', padding: '4px 8px', fontSize: '12px', color: '#374151' }}>
              {loop.label}
            </div>
          ) : undefined
        })
      })
    
    // Bypass connections (from this step)
    bypassConnections
      .filter(bypass => bypass.from === stepId)
      .forEach(bypass => {
        const toIndex = steps.findIndex(s => s.id === bypass.to)
        const fromIndex = steps.findIndex(s => s.id === bypass.from)
        
        relations.push({
          targetId: bypass.to,
          targetAnchor: toIndex > fromIndex ? 'bottom' : 'top',
          sourceAnchor: 'bottom',
          style: { 
            strokeColor: '#6b7280', 
            strokeWidth: 1.5 
          },
          label: bypass.label ? (
            <div style={{ marginTop: '-20px', backgroundColor: 'white', border: '2px solid #d1d5db', borderRadius: '6px', padding: '6px 12px', fontSize: '12px', fontWeight: 600, color: '#374151' }}>
              {bypass.label}
            </div>
          ) : undefined
        })
      })
    
    // Exit connections (from this step)
    exitConnections
      .filter(exit => exit.from === stepId)
      .forEach(exit => {
        const exitTargetId = `exit-${exit.from}`
        relations.push({
          targetId: exitTargetId,
          targetAnchor: 'top',
          sourceAnchor: 'bottom',
          style: { 
            strokeColor: '#6b7280', 
            strokeWidth: 1.5 
          },
          label: exit.label ? (
            <div style={{ marginTop: '-20px', backgroundColor: 'white', border: '1px solid #d1d5db', borderRadius: '4px', padding: '4px 8px', fontSize: '12px', color: '#374151' }}>
              {exit.label}
            </div>
          ) : undefined
        })
      })
    
    return relations
  }

  const rowStyle = { margin: '20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '24px' }

  return (
    <div className="w-full overflow-auto bg-white" style={{ padding: '20px 0', minHeight: '200px' }}>
      <div className="min-w-max px-8">
        <ArcherContainer 
          strokeColor="#6b7280"
          strokeWidth={1.5}
          offset={10}
          svgContainerStyle={{ zIndex: 0, overflow: 'visible', pointerEvents: 'none' }}
        >
          <div style={rowStyle}>
            {steps.map((step) => {
              const relations = buildRelations(step.id)
              
              return (
                <ArcherElement
                  key={step.id}
                  id={step.id}
                  relations={relations}
                >
                  <div>
                    <FlowBox 
                      label={step.label} 
                      users={step.users}
                    />
                  </div>
                </ArcherElement>
              )
            })}
            
            {/* Create invisible exit target elements */}
            {exitConnections.map((exit, idx) => {
              const fromIndex = steps.findIndex(s => s.id === exit.from)
              if (fromIndex === -1) return null
              
              return (
                <ArcherElement
                  key={`exit-target-${idx}`}
                  id={`exit-${exit.from}`}
                >
                  <div 
                    style={{
                      width: '1px',
                      height: '1px',
                      visibility: 'hidden'
                    }}
                  />
                </ArcherElement>
              )
            })}
          </div>
        </ArcherContainer>
      </div>
    </div>
  )
}

export default ConversationFlow
