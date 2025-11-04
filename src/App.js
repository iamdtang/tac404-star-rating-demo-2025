import { useState } from "react";
import StarRating from "./StarRating";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import "bootstrap/dist/css/bootstrap.css";

function App() {
  const [rating1, setRating1] = useState(3);

  return (
    <>
      <p>5 star review is much appreciated</p>

      <StarRating
        rating={rating1}
        onStarClick={(newRating) => {
          setRating1(newRating);
        }}
      >
        {(isStarFilled) => {
          return (
            <FontAwesomeIcon
              icon={faStar}
              size="3x"
              color={isStarFilled ? "yellow" : "#eee"}
            />
          );
        }}
      </StarRating>
    </>
  );
}

export default App;
