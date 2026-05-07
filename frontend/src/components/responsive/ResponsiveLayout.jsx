export function ResponsivePageWrapper({ children, className = "" }) {
  return (
    <div className={`min-h-screen w-full max-w-full overflow-x-hidden ${className}`}>
      {children}
    </div>
  )
}

export function DashboardContainer({ children, className = "" }) {
  return (
    <div className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  )
}

export function ResponsiveCardGrid({ children, className = "" }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 ${className}`}>
      {children}
    </div>
  )
}

export function ResponsiveStack({ children, className = "" }) {
  return (
    <div className={`flex flex-col lg:flex-row gap-4 md:gap-6 min-w-0 ${className}`}>
      {children}
    </div>
  )
}
