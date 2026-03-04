import React from "react";

interface WithLoadingProps {
  isLoading: boolean;
  error?: Error | null;
}

export function withLoading<T extends object>(
  Component: React.ComponentType<T>,
  LoadingComponent?: React.ComponentType
) {
  return function WithLoadingComponent(props: T & WithLoadingProps) {
    const { isLoading, error, ...rest } = props;

    if (isLoading) {
      return LoadingComponent ? (
        <LoadingComponent />
      ) : (
        <div className="min-h-[50vh] flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-brand border-t-transparent rounded-full animate-spin" />
        </div>
      );
    }

    if (error) {
      return (
        <div className="min-h-[50vh] flex items-center justify-center text-rose-500 font-mono uppercase tracking-widest">
          SYSTEM_ERROR: {error.message}
        </div>
      );
    }

    return <Component {...(rest as T)} />;
  };
}
