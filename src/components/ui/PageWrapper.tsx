import { PageWrapperProps } from '../../types/components/pageWrapper.types';

export const PageWrapper = ({
  title,
  breadcrumbs = [],
  actions,
  children
}: PageWrapperProps) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              {/* Breadcrumbs */}
              {breadcrumbs.length > 0 && (
                <nav className="flex mb-4" aria-label="Breadcrumb">
                  <ol className="flex items-center space-x-2">
                    {breadcrumbs.map((item, index) => (
                      <li key={index} className="flex items-center">
                        {index > 0 && (
                          <svg
                            className="flex-shrink-0 h-5 w-5 text-gray-400"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sm font-medium text-gray-500 hover:text-gray-700"
                          >
                            {item.label}
                          </a>
                        ) : (
                          <span
                            className={index === breadcrumbs.length - 1 ? 'text-sm font-medium text-gray-900' : 'text-sm font-medium text-gray-500'}
                          >
                            {item.label}
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {/* Page Title */}
              <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            </div>

            {/* Page Actions */}
            {actions && (
              <div className="ml-6 flex-shrink-0">
                {actions}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Page Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};