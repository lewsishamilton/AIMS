import React from "react";
import FloatingPoster from "./FloatingPoster";

const POPUP_IMAGE = "/images/admissions-popup.jpg?v=7";

/**
 * Admissions poster, orbiting in a circular path around the home page.
 *
 * The artwork is ~2:3 (682x1024), so width drives height; the cap keeps the
 * whole card inside the viewport on short laptop screens while leaving room to orbit.
 */
export const AdmissionsPopup: React.FC = () => (
  <FloatingPoster
    src={POPUP_IMAGE}
    alt="AIMS included in the NMC updated PG seat matrix for 2026–27. PG courses: MD Dermatology, General Medicine, Paediatrics, Anesthesiology, Biochemistry, Pathology; MS Obstetrics and Gynaecology, Orthopedics, General Surgery, Ophthalmology. Admissions enquiry: Dr. Ch. Achireddy, 9000994842"
    label="Admissions announcement poster"
    closeLabel="Close admissions poster"
    posterId="admissions"
    motionMode="orbit"
    widthClass="w-[min(86vw,380px,52svh)]"
  />
);

export default AdmissionsPopup;
