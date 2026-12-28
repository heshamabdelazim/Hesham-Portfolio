import Particles from "./Particles";

const BG_particles = () => (
  <Particles
    particleColors={["#beb6dc"]}
    particleCount={150}
    particleSpread={15}
    speed={0.1}
    particleBaseSize={100}
    className="background-particles"
  />
);

export default BG_particles;
