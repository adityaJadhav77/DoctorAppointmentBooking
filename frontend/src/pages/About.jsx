import { assets } from "../assets/assets_frontend/assets";

const About = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 text-gray-500">
        <p>
          ABOUT <span className="text-gray-700 font-medium">US</span>
        </p>
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-12">
        <img
          className="w-full md:max-w-[360px]"
          src={assets.about_image}
          alt=""
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-m text-gray-600">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus
            nisi temporibus consequuntur? Esse quisquam aliquid quasi quae iure
            nisi libero quia labore dignissimos magni, saepe voluptatem. Iure
            exercitationem fugiat architecto!
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa sunt
            recusandae cum quo. Quam quaerat neque officia quia ipsa esse hic,
            consectetur dolores beatae vitae maiores nostrum commodi doloribus,
            similique nesciunt eius. Beatae, perspiciatis harum!
          </p>
          <b className=" text-gray-800">Our Vision</b>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea quaerat
            sit magni dolore blanditiis quasi quae. Illo quaerat, laudantium hic
            tempora architecto exercitationem obcaecati dicta.
          </p>
        </div>
      </div>

      <div className="text-xl my-4">
        <p className="text-gray-700 font-semibold">
          WHY <span>CHOOSE US</span>
        </p>
      </div>

      <div className="flex flex-col md:flex-row mb-10">
        <div className="border px-10 md:px-16 py-8 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>Efficiency</b>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati
            sit fuga beatae!
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>Convenience</b>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            Consequuntur est illo id.
          </p>
        </div>
        <div className="border px-10 md:px-16 py-8 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>Personalization</b>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Omnis
            impedit sapiente ullam.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
