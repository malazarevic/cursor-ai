import React from 'react'

interface ExampleComponentProps {
  title?: string
}

const ExampleComponent: React.FC<ExampleComponentProps> = ({ 
  title = 'Example Component' 
}) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">
        {title}
      </h2>
      <p className="text-gray-600">
        This is an example component. You can create more components in the{' '}
        <code className="bg-gray-100 px-1 rounded">src/components</code> folder.
      </p>
    </div>
  )
}

export default ExampleComponent
