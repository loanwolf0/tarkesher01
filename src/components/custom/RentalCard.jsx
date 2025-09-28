function RentalCard({ heading, text, img1, from, to, price, priceDetails }) {
    return (
        <div className="rent-card">
            <div className="t-image">
                <img alt={heading} src={img1} />
            </div>
            <h4>{heading}</h4>
            <p>{text}</p>
            <div className="rental-details">
                <p><strong>From:</strong> {from}</p>
                <p><strong>To:</strong> {to}</p>
                <p><strong>Price:</strong> ₹{price}</p>
                <p className="price-details">{priceDetails}</p>
            </div>
        </div>
    );
}

export default RentalCard;