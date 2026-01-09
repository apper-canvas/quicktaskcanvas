const Loading = () => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="space-y-4 w-full max-w-2xl">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="bg-white rounded-xl p-6 shadow-sm animate-pulse"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="space-y-2 flex-1">
                <div className="h-5 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-100 rounded w-1/2"></div>
              </div>
              <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
            </div>
            <div className="flex items-center justify-between">
              <div className="h-4 bg-gray-100 rounded w-24"></div>
              <div className="flex gap-2">
                <div className="h-8 w-8 bg-gray-200 rounded"></div>
                <div className="h-8 w-8 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Loading;