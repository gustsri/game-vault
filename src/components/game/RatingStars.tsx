import { AiFillStar, AiOutlineStar } from "react-icons/ai";

interface RatingStarsProps {
  rating: number | null;
  maxRating?: number;
  filledColor?: string;
  emptyColor?: string;
  starSize?: string;
  showRatingText?: boolean; // ✅ เพิ่ม props สำหรับแสดงคะแนน
}

const RatingStars = ({
  rating,
  maxRating = 5,
  filledColor = "text-yellow-500",
  emptyColor = "text-gray-400",
  starSize = "h-4 w-4",
  showRatingText = false, // ✅ ค่าเริ่มต้นเป็น false
}: RatingStarsProps) => {
  const flooredRating = Math.floor(rating || 0); // ✅ ปัดเศษลง
  const stars = [];

  for (let i = 0; i < maxRating; i++) {
    if (i < flooredRating) {
      stars.push(
        <AiFillStar
          key={i}
          className={`${starSize} ${filledColor} inline-block`}
        />
      ); // ✅ ดาวเต็ม
    } else {
      stars.push(
        <AiOutlineStar
          key={i}
          className={`${starSize} ${emptyColor} inline-block`}
        />
      ); // ✅ ดาวเปล่า
    }
  }

  return (
    <div className="flex items-center gap-1">
      {stars}
      {showRatingText && (
        <span className="text-sm text-gray-600 ml-1">
          {rating?.toFixed(1)}/{maxRating} {/* ✅ แสดงคะแนน */}
        </span>
      )}
    </div>
  );
};

export default RatingStars;