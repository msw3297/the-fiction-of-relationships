export default function ReviewCardSkeleton() {
  return (
      <div
        className="
          h-40 w-full
          px-4
          flex flex-row items-center gap-4
          bg-gray-50
          shadow-2xs
          animate-pulse
          rounded-sm
        "
      >
        <div 
          className="
            w-[100px] h-[100px]
            bg-gray-200
            rounded-sm
          "
        />

        <div className="
            flex flex-col items-start gap-4
          "
        >
          <span className="bg-gray-200 h-1 w-40 animate-pulse"/>
          <span className="bg-gray-200 h-1 w-40 animate-pulse" />
          <span className="bg-gray-200 h-1 w-40 animate-pulse" />
        </div>  
      </div>
  );
}