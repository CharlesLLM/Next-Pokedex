export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="relative size-16">
        <div className="absolute top-0 left-0 size-full border-4 border-red-600 rounded-full border-t-transparent animate-spin"></div>
      </div>
    </div>
  );
}
