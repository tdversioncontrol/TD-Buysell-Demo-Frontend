'use client'
import StarRating from "./StarRating";
import { Progress } from "@/components/ui/progress";
import { StarIcon } from "@phosphor-icons/react";
import { useTranslation } from "@/lang/useTranslation";

const RatingsSummary = ({ averageRating, ratings_count }) => {
    const { t } = useTranslation();

    // Calculate total ratings from the object
    const totalRatings = ratings_count
        ? Object.values(ratings_count).reduce((sum, count) => sum + Number(count), 0)
        : 0;

    return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-4 rounded-3xl bg-primary/5">
            {/* Average Rating Section */}
            <div className="md:col-span-4 md:order-last flex flex-col justify-center rounded-2xl bg-white p-6">
                <h1 className="font-bold text-6xl text-center text-primary tracking-tight">{averageRating}</h1>
                <div className="mt-4 flex flex-col items-center justify-center gap-1">
                    <StarRating rating={Number(averageRating)} className="size-7" />
                    <p className="text-sm">{totalRatings} {t('ratings')}</p>
                </div>
            </div>

            {/* Rating Progress Bars Section */}
            <div className="md:col-span-8 flex flex-col justify-center md:px-4">
                <div className="flex flex-col gap-2">
                    {[5, 4, 3, 2, 1].map((rating) => {
                        const count = ratings_count?.[rating] || 0;
                        const percentage = totalRatings > 0 ? (count / totalRatings) * 100 : 0;
                        return (
                            <div className="flex items-center gap-2" key={`rating-${rating}`}>
                                <div className="flex items-center gap-1">
                                    {rating}
                                    <StarIcon size={24} className='text-primary' weight="fill" />
                                </div>
                                <Progress value={percentage} className='h-3' />
                                <span>{count}</span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
};

export default RatingsSummary; 