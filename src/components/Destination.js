import rentals from "../utils/designation.util";
import DestinationData from "./DestinationData";
import "./DestinationStyles.css";

const Destination = () => {
  return (
    <div className="destination">
      <h1>Popular Destinations</h1>
      <p> Tours give you the opportunity to </p>

      {rentals.slice(0,2).map((rental, index) => (
        <DestinationData
          key={index}
          className={index % 2 === 0 ? 'first-des' : 'first-des-reverse'}
          heading={rental.heading}
          text={rental.text}
          img1={rental.img1}
          img2={rental.img2}
        />
      ))}
    </div>
  );
};

export default Destination;
