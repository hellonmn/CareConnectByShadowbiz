import React, {useContext} from 'react'
import doctorContext from '../context/doctors/doctorContext'
import DoctorState from '../context/doctors/DoctorState';
import Navbar from './Navbar';

export default function Chats() {
const a = useContext(doctorContext);
  return (
    <>
    <div>
      Chat screen
    </div>
    <Navbar/>
    </>
  )
}
