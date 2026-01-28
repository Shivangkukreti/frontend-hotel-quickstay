import { createContext, useState } from "react";
import { useUser, useAuth } from "@clerk/clerk-react";
import axios from "axios";
import { useEffect } from "react";
export const Appcontext = createContext();

function Appcontextprovider({ children }) {
  let [islogin, setlogin] = useState(false);
  let [userdata, setuserdata] = useState({});
  let [myrooms, setmyrooms] = useState([]);
  let [mybookings, setmybookings] = useState([]);
  let [allrooms, setallrooms] = useState([]);
  let url = import.meta.env.VITE_BACKEND_URL;
  let { user } = useUser();
  let { getToken } = useAuth();

  async function getuser() {
    let token = await getToken();
    let { data } = await axios.get(url + "/user/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (data.success) {
      console.log(data.myuser);
      setuserdata(data.myuser);
    }
  }

  async function getmyrooms() {
    let token = await getToken();
    let { data } = await axios.get(url + "/room/myrooms", {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (data.success) {
      setmyrooms(data.rooms);
    }
  }

  useEffect(() => {
    if (user) {
      getuser();
      getmyrooms();
      getmybookings();
    }
  }, [user]);

  async function getallrooms() {
    let { data } = await axios.get(url + "/room/getrooms");
    if (data.success) {
      setallrooms(data.rooms);
      console.log(data.rooms);
    }
  }
  useEffect(() => {
    getallrooms();
  }, []);


  async function getmybookings() {
    let token = await getToken();
    let { data } = await axios.get(url + "/booking/mybookings", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (data.success) {
      setmybookings(data.bookings);
    }
  }

  let value = {
    islogin,
    setlogin,
    url,
    userdata,
    getToken,
    getuser,
    myrooms,
    getmyrooms,
    allrooms,
    getallrooms,
    mybookings,
    getmybookings,
  
  
  }

  return <Appcontext.Provider value={value}>{children}</Appcontext.Provider>;
}

export default Appcontextprovider;
