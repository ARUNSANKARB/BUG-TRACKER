const LoadingSkeleton = () => {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((index) => (
        <div key={index} className="h-24 rounded-[2rem] bg-slate-800/70 p-5 shadow-soft animate-pulse" />
      ))}
    </div>
  );
};

export default LoadingSkeleton;
