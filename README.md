# Healthcare Appointment & Blood Donation Platform

## Overview
This platform is designed to streamline hospital and blood donation services by providing two separate portals: **Admin Portal** and **User Portal**. The system enables patients to book appointments, track bed availability, and request blood donations while allowing hospital staff to manage doctors, beds, and appointments efficiently.

## Features
### **Dashboard**
**User Portal:**
1. Login/Signup Page
2. Profile Tab with a progress bar to complete the profile
3. "Complete Your Profile" popup for user details like address, blood type, etc.

**Receptionist Portal:**
1. Add Doctor
2. Add Patients
3. Manage Bed Booking Data

### **Appointment Booking System**
**User Portal:**
1. View nearest hospitals and doctors
2. Check hospital ratings
3. Select hospital, choose doctor, and pick available time slots
4. Make payment and wait for confirmation
5. Receive a digital blank report, which gets updated post-appointment
6. Get a unique 6-digit code for hospital confirmation

**Receptionist Portal:**
1. Schedule daily doctor availability slots
2. Accept online appointment requests
3. Process all appointments through the app to prevent offline/online conflicts

**Backend Workflow:**
1. All appointments are booked through the platform to prevent clashes
2. Pending and confirmed booking requests are stored in an "Appointments" tab

### **Emergency Blood Donation System**
**User Portal:**
1. Request blood by entering details like location and blood type
2. Connect with blood banks, individual donors, and college initiatives

**Receptionist Portal (Blood Bank):**
1. Receive notifications for blood requests in nearby locations
2. Accept and process requests via the app

**Individual Donors:**
1. Receive emergency blood request notifications
2. Earn unit blood certificates for future needs

**Backend Process:**
1. Blood banks honor unit certificates, ensuring donors can redeem blood when needed
2. The platform facilitates transactions between blood banks and recipients, ensuring a profit margin while maintaining affordability
3. Notifications are sent to registered donors for upcoming donation camps

## **Technology Stack**
- **Frontend:** React.js
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **UI/UX Design:** Figma ([Figma Design Link](https://www.figma.com/proto/YgO2V6gWGpkm0XAYSZrIJP/Untitled?node-id=1-2254&node-type=canvas&t=hZvfBEs5daYgg6N7-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2566))

## **Admin & User Portal Overview**
### **Admin Portal (Receptionist)**
- Manage doctors, schedules, beds, and appointment requests
- Handle blood donation requests and maintain real-time bed availability data

### **User Portal**
- Request blood donations (notified to blood banks and donors)
- Track real-time bed availability
- Book online doctor appointments from home

## **Conclusion**
This MERN stack-based platform improves healthcare efficiency by digitizing hospital operations and blood donation management, ensuring better accessibility and user convenience.
