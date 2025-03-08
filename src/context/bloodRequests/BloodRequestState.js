import BloodRequestContext from "./bloodRequestContext.js";
import { useState } from "react";

const BloodRequestState = (props) => {
  const bloodRequestInitial = [];
  const loadingInitial = true;
  const [loading, setLoading] = useState(loadingInitial);
  const [bloodRequests, setBloodRequests] = useState(bloodRequestInitial);

  const fetchBloodRequests = async () => {
    try {
      console.log("Fetching...");
      setLoading(true);
      let url = `${process.env.REACT_APP_BACKEND_URL}/api/bloodRequest/getallrequests`;
      
      let data = await fetch(url);
      let parsedData = await data.json();
      console.log(parsedData);
      
      // Update state with the fetched bloodRequests
      setLoading(false);
      setBloodRequests(parsedData);
      console.log("Fetching done");
    } catch (error) {
      console.error("Error fetching bloodRequests: ", error);
    }
  };

  return (
    <BloodRequestContext.Provider value={{ bloodRequests, setBloodRequests, fetchBloodRequests, loading }}>
      {props.children}
    </BloodRequestContext.Provider>
  );
};

export default BloodRequestState;
