import RequestContext from "./requestContext.js";
import { useState } from "react";

const RequestState = (props) => {
  const requestInitial = [
    {
      _id: "6707b79386ab4f4fc4dbf1e8",
      user: "6707b120edfd3a3c53f4dac3",
      patient_name: "nmnmnm",
      blood_group: "A++",
      __v: 0,
    },
    {
      _id: "6707b79386ab4f4fc4dbf1e8",
      user: "6707b120edfd3a3c53f4dac3",
      patient_name: "nmnmnm",
      blood_group: "A++",
      __v: 0,
    },
  ];
  const loadingInitial = true;
  const [loading, setLoading] = useState(loadingInitial);
  const [request, setRequests] = useState(requestInitial);

  return (
    <RequestContext.Provider value={{ request, setRequests, loading }}>
      {props.children}
    </RequestContext.Provider>
  );
};
