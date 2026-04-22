type StarRatingProps = {
  rating: number;
  reviewCount?: number;
};

export default function StarRating({ rating, reviewCount }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1.5 mt-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={star <= Math.round(rating) ? "text-star" : "text-[#E8E8E8]"}
            style={{ fontSize: "16px", lineHeight: 1 }}
          >
            ★
          </span>
        ))}
      </div>
      {reviewCount !== undefined && (
        <span className="text-muted text-xs">({reviewCount})</span>
      )}
    </div>
  );
}
