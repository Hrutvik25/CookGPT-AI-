import { AlertCircle, XCircle } from 'lucide-react';

/**
 * Error alert component with retry functionality
 * @param {Object} props
 * @param {string} props.message - Error message to display
 * @param {Function} props.onRetry - Retry callback function
 * @param {Function} props.onDismiss - Dismiss callback function
 */
const ErrorAlert = ({ message, onRetry, onDismiss }) => {
  return (
    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <AlertCircle className="w-5 h-5 text-red-500 dark:text-red-400" />
        </div>
        
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-medium text-red-800 dark:text-red-300">
            Error
          </h3>
          <p className="mt-1 text-sm text-red-700 dark:text-red-400">
            {message || 'An unexpected error occurred. Please try again.'}
          </p>
          
          {onRetry && (
            <div className="mt-3">
              <button
                onClick={onRetry}
                className="text-sm font-medium text-red-700 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 focus:outline-none focus:underline transition-colors"
              >
                Try again
              </button>
            </div>
          )}
        </div>

        {onDismiss && (
          <button
            onClick={onDismiss}
            className="flex-shrink-0 ml-3 text-red-500 hover:text-red-600 focus:outline-none"
            aria-label="Dismiss error"
          >
            <XCircle className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorAlert;
