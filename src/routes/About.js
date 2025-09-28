import AboutUs from "../components/AboutUs";
import Hero from "../components/Hero";

function About() {
  return (
    <>
      <Hero
        cName="hero-mid"
        heroImg="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&h=400"
        title=""
        btnClass="hide"
      />

      <AboutUs />
    </>
  );
}
export default About;
