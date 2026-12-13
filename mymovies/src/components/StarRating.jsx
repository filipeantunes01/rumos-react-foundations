import { useState } from 'react';

export default function StarRating() {

    const [myRating, setMyRating] = useState(0);

    return (
        <div className="stars">
            {[1, 2, 3, 4, 5].map(n => (
                <button
                    key={n}
                    className="star"
                    onClick={() => setMyRating(n)}
                >
                    {n <= myRating ? '★' : '☆'}
                </button>
            ))}

            {myRating > 0 && (
                <>
                    <span className="score">{myRating}/5</span>
                    <button className="clear" onClick={() => setMyRating(0)}>
                        Limpar
                    </button>
                </>
            )}
        </div>
    )
}
