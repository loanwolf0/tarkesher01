import rentals from "../utils/designation.util";
import TripData from "./TripData";
import "./TripStyles.css";

function Trip() {
  return (
    <div className="trip">
      <h1> Recent Trips </h1>
      <p> You can discover unique destination using Google Maps.</p>
      <div className="tripcard">
        {rentals.slice(2, 5).map((rental, index) =>
          <TripData
            key={index}
            // className={index % 2 === 0 ? 'first-des' : 'first-des-reverse'}
            heading={rental.heading}
            text={rental.text}
            image={rental.img1}
          // img2={rental.img2}
          />
        )}
      </div>
    </div>
  );
}

export default Trip;
