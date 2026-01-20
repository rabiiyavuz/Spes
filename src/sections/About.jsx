import me from "../assets/profile.png";

const About = () => {
  return (
    <section id="about" className="c-space section-spacing ">
      <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-6 gap-6 ">
        
        {/* About Me Section (2x3 grid) */}
        <div className="grid-1 black-color border-1 p-4 rounded-2xl border-purple-500">
          <div className="flex flex-row justify-center h-[15rem] md:h-[18rem]">
            <div>
              <h2 className="text-heading ">About Me</h2>
              <p className="subtext mt-4 ">
                Hello! My name is Rabia, and I'm a passionate developer...
              </p>
            </div>
            <img
              src={me}
              alt="profile"
              className="w-60 h-60 object-cover rounded-xl"
            />
          </div>
        </div>

        {/* My Skills Section (1x3 grid) */}
        <div className="grid-2 grid-black-color  ">
          <h3 className="text-xl font-semibold">My Skills</h3>
          {/* Add a list of skills */}
        </div>

        {/* My Portfolio Section (1x3 grid) */}
        <div className="grid-3 grid-default-color">
          <h3 className="text-xl font-semibold">My Portfolio</h3>
          {/* Add links to portfolio projects */}
        </div>
        
        {/* Education Section (1x2 grid) */}
        <div className="grid-4 grid-special-color md:col-span-2 h-[15rem] md:h-[12rem]">
          <h3 className="text-xl font-semibold">Do you want to do project</h3>
          {/* Add education details */}
        </div>

        {/* Profile Image Section (1x4 grid) */}
        <div className="grid-5 grid-default-color md:col-span-4 h-[15rem] md:h-[12rem]">
        </div>
      </div>
    </section>
  );
};


export default About;