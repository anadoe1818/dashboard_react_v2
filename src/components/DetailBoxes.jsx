import React, { useState } from 'react'

const DetailBoxes = () => {
  const [selectedBox, setSelectedBox] = useState(null)
  const [selectedConversationId, setSelectedConversationId] = useState(null)
  
  // Fake conversation IDs with error types
  const errorConversations = [
    { id: 'conv-001', errorType: 'Connection Error', timestamp: '10:00:35' },
    { id: 'conv-002', errorType: 'Database Error', timestamp: '11:15:40' },
    { id: 'conv-003', errorType: 'Timeout Error', timestamp: '09:30:30' },
    { id: 'conv-004', errorType: 'Connection Error', timestamp: '14:20:15' },
    { id: 'conv-005', errorType: 'Validation Error', timestamp: '15:45:22' },
    { id: 'conv-006', errorType: 'Timeout Error', timestamp: '16:10:50' },
    { id: 'conv-007', errorType: 'Database Error', timestamp: '17:30:12' },
    { id: 'conv-008', errorType: 'Connection Error', timestamp: '18:15:33' }
  ]
  
  // Fake transfer conversations
  const transferConversations = [
    { id: 't-conv-001', step: 'Payments', timestamp: '10:15:20' },
    { id: 't-conv-002', step: 'Cards', timestamp: '11:30:45' },
    { id: 't-conv-003', step: 'Payments', timestamp: '12:45:10' },
    { id: 't-conv-004', step: 'Fees', timestamp: '13:20:30' },
    { id: 't-conv-005', step: 'Payments', timestamp: '14:10:15' }
  ]
  
  // Fake drop conversations
  const dropConversations = [
    { id: 'd-conv-001', step: 'Payments', reason: 'User timeout', timestamp: '09:20:15' },
    { id: 'd-conv-002', step: 'Cards', reason: 'User abandoned', timestamp: '10:35:40' },
    { id: 'd-conv-003', step: 'Payments', reason: 'User timeout', timestamp: '11:50:22' },
    { id: 'd-conv-004', step: 'Fees', reason: 'User abandoned', timestamp: '13:15:55' },
    { id: 'd-conv-005', step: 'QNA', reason: 'User timeout', timestamp: '14:40:30' }
  ]
  
  // Fake back to menu conversations
  const backToMenuConversations = [
    { id: 'm-conv-001', step: 'Payments', timestamp: '10:25:10' },
    { id: 'm-conv-002', step: 'Cards', timestamp: '11:40:25' },
    { id: 'm-conv-003', step: 'Fees', timestamp: '12:55:40' },
    { id: 'm-conv-004', step: 'Payments', timestamp: '14:10:15' },
    { id: 'm-conv-005', step: 'QNA', timestamp: '15:25:30' }
  ]
  
  // Fake after completion conversations
  const afterCompletionConversations = [
    { id: 'c-conv-001', action: 'Return to Main Menu', timestamp: '10:30:20' },
    { id: 'c-conv-002', action: 'Start New Conversation', timestamp: '11:45:35' },
    { id: 'c-conv-003', action: 'Return to Main Menu', timestamp: '13:00:50' },
    { id: 'c-conv-004', action: 'Exit', timestamp: '14:15:05' },
    { id: 'c-conv-005', action: 'Continue to Next Step', timestamp: '15:30:20' }
  ]
  
  // Fake conversation data
  const conversationData = {
    'conv-001': {
      id: 'conv-001',
      messages: [
        { type: 'user', text: 'Hello, I need help with my payment', timestamp: '10:00:15' },
        { type: 'bot', text: 'I can help you with that. What type of payment are you looking for?', timestamp: '10:00:18' },
        { type: 'user', text: 'I want to check my outgoing payment', timestamp: '10:00:25' },
        { type: 'bot', text: 'Sure, let me check that for you.', timestamp: '10:00:28' },
        { type: 'error', text: 'ERROR: Unable to retrieve payment information. System timeout.', timestamp: '10:00:35', isError: true },
        { type: 'bot', text: 'I apologize for the inconvenience. Would you like to try again?', timestamp: '10:00:40' },
        { type: 'user', text: 'Yes, please try again', timestamp: '10:00:45' },
        { type: 'bot', text: 'Let me retry the request...', timestamp: '10:00:48' }
      ]
    },
    'conv-002': {
      id: 'conv-002',
      messages: [
        { type: 'user', text: 'Hi, I have a question about my card', timestamp: '11:15:20' },
        { type: 'bot', text: 'I\'m here to help with card-related questions.', timestamp: '11:15:23' },
        { type: 'user', text: 'My card was declined', timestamp: '11:15:30' },
        { type: 'bot', text: 'Let me check your card status...', timestamp: '11:15:33' },
        { type: 'error', text: 'ERROR: Database connection failed. Please try again later.', timestamp: '11:15:40', isError: true },
        { type: 'bot', text: 'I encountered an issue. Please contact support.', timestamp: '11:15:45' }
      ]
    },
    'conv-003': {
      id: 'conv-003',
      messages: [
        { type: 'user', text: 'I need to report a payment issue', timestamp: '09:30:10' },
        { type: 'bot', text: 'I can help you report that. Can you provide more details?', timestamp: '09:30:13' },
        { type: 'user', text: 'My payment was not processed', timestamp: '09:30:20' },
        { type: 'bot', text: 'Let me investigate this for you...', timestamp: '09:30:23' },
        { type: 'error', text: 'ERROR: Payment service unavailable. Retry in a few minutes.', timestamp: '09:30:30', isError: true }
      ]
    }
  }
  
  // Default conversation generator
  const getConversation = (id) => {
    if (conversationData[id]) {
      return conversationData[id]
    }
    
    // Generate conversation based on type
    if (id.startsWith('t-')) {
      return {
        id: id,
        messages: [
          { type: 'user', text: 'I need to transfer', timestamp: '10:00:00' },
          { type: 'bot', text: 'I can help with that transfer.', timestamp: '10:00:02' },
          { type: 'user', text: 'Transfer completed', timestamp: '10:00:15' },
          { type: 'bot', text: 'Transfer successful!', timestamp: '10:00:18' }
        ]
      }
    }
    
    if (id.startsWith('d-')) {
      return {
        id: id,
        messages: [
          { type: 'user', text: 'Hello', timestamp: '10:00:00' },
          { type: 'bot', text: 'Hi! How can I help?', timestamp: '10:00:02' },
          { type: 'user', text: 'I need help', timestamp: '10:00:10' },
          { type: 'bot', text: 'Sure, let me assist you...', timestamp: '10:00:12' }
        ]
      }
    }
    
    if (id.startsWith('m-')) {
      return {
        id: id,
        messages: [
          { type: 'user', text: 'I want to go back', timestamp: '10:00:00' },
          { type: 'bot', text: 'Returning to main menu...', timestamp: '10:00:02' },
          { type: 'user', text: 'Thank you', timestamp: '10:00:05' }
        ]
      }
    }
    
    if (id.startsWith('c-')) {
      return {
        id: id,
        messages: [
          { type: 'user', text: 'I completed my task', timestamp: '10:00:00' },
          { type: 'bot', text: 'Great! Journey completed successfully.', timestamp: '10:00:02' },
          { type: 'user', text: 'What can I do next?', timestamp: '10:00:05' },
          { type: 'bot', text: 'You can return to main menu or start a new conversation.', timestamp: '10:00:08' }
        ]
      }
    }
    
    return {
      id: id,
      messages: [
        { type: 'user', text: 'Hello', timestamp: '10:00:00' },
        { type: 'bot', text: 'Hi! How can I help you?', timestamp: '10:00:02' },
        { type: 'error', text: 'ERROR: Sample error message', timestamp: '10:00:05', isError: true },
        { type: 'bot', text: 'I apologize for the error.', timestamp: '10:00:10' }
      ]
    }
  }

  const detailBoxes = [
    {
      id: 'errors',
      title: 'Errors',
      data: {
        total: 245,
        byType: {
          'Connection Error': 120,
          'Timeout Error': 75,
          'Validation Error': 35,
          'Database Error': 15
        }
      }
    },
    {
      id: 'transfer',
      title: 'Transfer',
      data: {
        total: 3200,
        byStep: {
          'All Conversations': 2000,
          'Payments': 500,
          'Cards': 400,
          'Fees': 300
        },
        averageTime: '2.5 min',
        successRate: '94%'
      }
    },
    {
      id: 'drop',
      title: 'Drop',
      data: {
        total: 5200,
        byStep: {
          'All Conversations': 2500,
          'Payments': 1000,
          'Cards': 600,
          'Fees': 500,
          'QNA': 400,
          'Method Inquira': 200
        },
        averageDropTime: '45 sec',
        topReason: 'User timeout'
      }
    },
    {
      id: 'backToMainMenu',
      title: 'Back to Main Menu',
      data: {
        total: 4200,
        byStep: {
          'All Conversations': 2000,
          'Payments': 800,
          'Cards': 500,
          'Fees': 400,
          'QNA': 300,
          'Method Inquira': 200
        },
        averageTime: '1.2 min',
        returnRate: '12%'
      }
    },
    {
      id: 'afterCompletion',
      title: 'After Completion',
      data: {
        completed: 700,
        nextActions: {
          'Return to Main Menu': 350,
          'Start New Conversation': 200,
          'Exit': 100,
          'Continue to Next Step': 50
        },
        satisfaction: '87%',
        averageCompletionTime: '5.3 min'
      }
    }
  ]

  const handleBoxClick = (boxId) => {
    setSelectedBox(boxId)
    setSelectedConversationId(null) // Reset conversation selection
  }

  const handleConversationClick = (conversationId) => {
    setSelectedConversationId(conversationId)
  }

  const getConversationsForBox = (boxId) => {
    switch (boxId) {
      case 'errors':
        return errorConversations
      case 'transfer':
        return transferConversations
      case 'drop':
        return dropConversations
      case 'backToMainMenu':
        return backToMenuConversations
      case 'afterCompletion':
        return afterCompletionConversations
      default:
        return []
    }
  }

  return (
    <div className="flex gap-6">
      {/* Left side - Detail Boxes, Metrics, and Table */}
      <div className="flex-1">
        {/* Detail Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          {detailBoxes.map((box) => (
            <div
              key={box.id}
              className={`
                bg-gray-100
                border-2 
                border-red-700
                rounded-lg
                px-4 py-3 
                shadow-md
                cursor-pointer
                transition-all
                hover:shadow-lg
                text-center
                ${selectedBox === box.id ? 'ring-2 ring-red-500 ring-offset-2' : ''}
              `}
              onClick={() => handleBoxClick(box.id)}
            >
              <h3 className="text-sm font-bold text-gray-800 mb-2">{box.title}</h3>
              <div className="text-lg font-bold text-gray-900">{box.data.total?.toLocaleString() || box.data.completed?.toLocaleString() || 0}</div>
            </div>
          ))}
        </div>

        {/* Selected Box Details */}
        {selectedBox && (
          <div className="space-y-4">
            {/* Metrics Breakdown */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">
                {detailBoxes.find(b => b.id === selectedBox)?.title} Breakdown
              </h3>
              
              {selectedBox === 'errors' && (
                <div className="space-y-2">
                  {Object.entries(detailBoxes.find(b => b.id === 'errors')?.data.byType || {}).map(([type, count]) => (
                    <div key={type} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="text-sm text-gray-800">{type}</span>
                      <span className="text-sm font-semibold text-gray-900">{count}</span>
                    </div>
                  ))}
                </div>
              )}
              
              {selectedBox === 'transfer' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-600">Success Rate</div>
                      <div className="text-sm font-semibold text-gray-800">{detailBoxes.find(b => b.id === 'transfer')?.data.successRate}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">Average Time</div>
                      <div className="text-sm font-semibold text-gray-800">{detailBoxes.find(b => b.id === 'transfer')?.data.averageTime}</div>
                    </div>
                  </div>
                  <div className="mt-3 space-y-2">
                    {Object.entries(detailBoxes.find(b => b.id === 'transfer')?.data.byStep || {}).map(([step, count]) => (
                      <div key={step} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-800">{step}</span>
                        <span className="text-sm font-semibold text-gray-900">{count.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {selectedBox === 'drop' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-600">Top Reason</div>
                      <div className="text-sm font-semibold text-gray-800">{detailBoxes.find(b => b.id === 'drop')?.data.topReason}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">Average Time</div>
                      <div className="text-sm font-semibold text-gray-800">{detailBoxes.find(b => b.id === 'drop')?.data.averageDropTime}</div>
                    </div>
                  </div>
                  <div className="mt-3 space-y-2">
                    {Object.entries(detailBoxes.find(b => b.id === 'drop')?.data.byStep || {}).map(([step, count]) => (
                      <div key={step} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-800">{step}</span>
                        <span className="text-sm font-semibold text-gray-900">{count.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {selectedBox === 'backToMainMenu' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-600">Return Rate</div>
                      <div className="text-sm font-semibold text-gray-800">{detailBoxes.find(b => b.id === 'backToMainMenu')?.data.returnRate}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">Average Time</div>
                      <div className="text-sm font-semibold text-gray-800">{detailBoxes.find(b => b.id === 'backToMainMenu')?.data.averageTime}</div>
                    </div>
                  </div>
                  <div className="mt-3 space-y-2">
                    {Object.entries(detailBoxes.find(b => b.id === 'backToMainMenu')?.data.byStep || {}).map(([step, count]) => (
                      <div key={step} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-800">{step}</span>
                        <span className="text-sm font-semibold text-gray-900">{count.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {selectedBox === 'afterCompletion' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-gray-600">Satisfaction</div>
                      <div className="text-sm font-semibold text-gray-800">{detailBoxes.find(b => b.id === 'afterCompletion')?.data.satisfaction}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">Average Time</div>
                      <div className="text-sm font-semibold text-gray-800">{detailBoxes.find(b => b.id === 'afterCompletion')?.data.averageCompletionTime}</div>
                    </div>
                  </div>
                  <div className="mt-3 space-y-2">
                    {Object.entries(detailBoxes.find(b => b.id === 'afterCompletion')?.data.nextActions || {}).map(([action, count]) => (
                      <div key={action} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-800">{action}</span>
                        <span className="text-sm font-semibold text-gray-900">{count.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Table with Conversations */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">
                {selectedBox === 'errors' ? 'Error Details' : 
                 selectedBox === 'transfer' ? 'Transfer Details' :
                 selectedBox === 'drop' ? 'Drop Details' :
                 selectedBox === 'backToMainMenu' ? 'Back to Menu Details' :
                 'After Completion Details'}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      {selectedBox === 'errors' && (
                        <>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Type of Error</th>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Conversation ID</th>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Timestamp</th>
                        </>
                      )}
                      {selectedBox === 'transfer' && (
                        <>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Step</th>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Conversation ID</th>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Timestamp</th>
                        </>
                      )}
                      {selectedBox === 'drop' && (
                        <>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Step</th>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Reason</th>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Conversation ID</th>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Timestamp</th>
                        </>
                      )}
                      {selectedBox === 'backToMainMenu' && (
                        <>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Step</th>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Conversation ID</th>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Timestamp</th>
                        </>
                      )}
                      {selectedBox === 'afterCompletion' && (
                        <>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Action</th>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Conversation ID</th>
                          <th className="text-left py-2 px-3 font-semibold text-gray-800">Timestamp</th>
                        </>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {getConversationsForBox(selectedBox).map((conv) => (
                      <tr
                        key={conv.id}
                        className={`
                          border-b border-gray-100 cursor-pointer transition-colors
                          ${selectedConversationId === conv.id ? 'bg-red-50' : 'hover:bg-gray-50'}
                        `}
                        onClick={() => handleConversationClick(conv.id)}
                      >
                        {selectedBox === 'errors' && (
                          <>
                            <td className="py-2 px-3 text-gray-800">{conv.errorType}</td>
                            <td className="py-2 px-3 text-gray-800 font-medium">{conv.id}</td>
                            <td className="py-2 px-3 text-gray-600 text-xs">{conv.timestamp}</td>
                          </>
                        )}
                        {selectedBox === 'transfer' && (
                          <>
                            <td className="py-2 px-3 text-gray-800">{conv.step}</td>
                            <td className="py-2 px-3 text-gray-800 font-medium">{conv.id}</td>
                            <td className="py-2 px-3 text-gray-600 text-xs">{conv.timestamp}</td>
                          </>
                        )}
                        {selectedBox === 'drop' && (
                          <>
                            <td className="py-2 px-3 text-gray-800">{conv.step}</td>
                            <td className="py-2 px-3 text-gray-800">{conv.reason}</td>
                            <td className="py-2 px-3 text-gray-800 font-medium">{conv.id}</td>
                            <td className="py-2 px-3 text-gray-600 text-xs">{conv.timestamp}</td>
                          </>
                        )}
                        {selectedBox === 'backToMainMenu' && (
                          <>
                            <td className="py-2 px-3 text-gray-800">{conv.step}</td>
                            <td className="py-2 px-3 text-gray-800 font-medium">{conv.id}</td>
                            <td className="py-2 px-3 text-gray-600 text-xs">{conv.timestamp}</td>
                          </>
                        )}
                        {selectedBox === 'afterCompletion' && (
                          <>
                            <td className="py-2 px-3 text-gray-800">{conv.action}</td>
                            <td className="py-2 px-3 text-gray-800 font-medium">{conv.id}</td>
                            <td className="py-2 px-3 text-gray-600 text-xs">{conv.timestamp}</td>
                          </>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right side - Mobile Phone Conversation View */}
      {selectedConversationId && (
        <div className="w-80 flex-shrink-0">
          <div className="bg-white border-2 border-gray-300 rounded-3xl p-4 shadow-2xl">
            {/* Phone Header */}
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <div className="w-8 h-1 bg-gray-300 rounded"></div>
              </div>
              <div className="text-xs font-semibold text-gray-800">{selectedConversationId}</div>
              <div className="w-6 h-6 bg-gray-200 rounded"></div>
            </div>

            {/* Conversation Messages */}
            <div className="space-y-3 max-h-[500px] overflow-y-auto" style={{ minHeight: '400px' }}>
              {getConversation(selectedConversationId).messages.map((message, index) => (
                <div
                  key={index}
                  className={`
                    ${message.isError 
                      ? 'bg-yellow-200 border-2 border-yellow-400' 
                      : message.type === 'user' 
                        ? 'bg-blue-500 text-white ml-auto' 
                        : 'bg-gray-200 text-gray-800'
                    }
                    rounded-lg p-3 max-w-[85%]
                    ${message.type === 'user' ? 'ml-auto' : 'mr-auto'}
                  `}
                >
                  <div className="text-xs font-medium mb-1">
                    {message.type === 'user' ? 'You' : message.type === 'error' ? 'System Error' : 'Assistant'}
                  </div>
                  <div className={`text-sm ${message.isError ? 'text-red-800 font-semibold' : message.type === 'user' ? 'text-white' : 'text-gray-800'}`}>
                    {message.text}
                  </div>
                  <div className={`text-[10px] mt-1 ${message.isError ? 'text-red-600' : message.type === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                    {message.timestamp}
                  </div>
                </div>
              ))}
            </div>

            {/* Phone Footer */}
            <div className="mt-4 pt-3 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-xs text-gray-500">
                  Type a message...
                </div>
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">→</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DetailBoxes
