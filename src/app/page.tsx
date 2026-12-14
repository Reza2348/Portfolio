import React from "react";
import HeroBanner from "@/components/HeroBanner/HeroBanner";
import MySkills from "@/components/MySkills/My Skills";
import MyExperience from "@/components/MyExperience/My Experience";
import Aboutme from "@/components/Aboutme/About me";
import MyProjects from "@/components/MyProjects/My Projects";
import MyTestimonial from "@/components/MyTestimonial/My Testimonial";
import ContactUS from "@/components/ContactUS/Contact US";

const Page = () => {
  return (
    <div>
      <HeroBanner />
      <MySkills />
      <MyExperience />
      <Aboutme />
      <MyProjects />
      <MyTestimonial />
      <ContactUS />
    </div>
  );
};

export default Page;
