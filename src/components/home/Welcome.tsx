import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Welcome: React.FC = () => {
  return (
    <section className="section bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <div className="relative flex justify-center">
              <img loading="lazy" decoding="async"
                src={`${import.meta.env.BASE_URL}Home/principal.jpg`}
                alt="Principal of St. Michel's"
                className="rounded-lg shadow-xl max-w-md w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="lg:pl-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Principal's Message
              </h2>

              <div className="mb-6 md:text-base text-sm font-semibold text-gray-700 space-y-4">
                <p>Welcome to St. Michel's English School, Kanakapura.</p>
                <p>For over four decades, St. Michel's English School has stood as a cornerstone of academic excellence, character building, and holistic development on Mysuru Main Road in Kanakapura. As we step into a rapidly evolving era of education, our mission remains deeply rooted in nurturing curious minds, disciplined hearts, and compassionate citizens who are prepared to excel both in the classroom and in life.</p>
                <p>At St. Michel's, we believe that true education extends far beyond textbooks and examinations. While our dedicated faculty ensures strong foundational learning from Day Care and Nursery through Grade 10, as evidenced by our consistent 100% SSLC Board Examination results and Taluk-level academic distinctions, we place equal emphasis on co-curricular and physical growth. Through specialized coaching in Karate, Dance, Bandset, Yoga, Scouts & Guides, and competitive athletics, alongside dedicated Spoken English, Handwriting, and remedial support programs, every child is given the platform to discover and refine their unique talents.</p>
                <p>Our campus is designed to provide a safe, inclusive, and stimulating learning environment. Equipped with modern Science, Mathematics, and Computer laboratories, an Audio-Visual room, a well-stocked library, dedicated activity and skill rooms, wheelchair accessibility, lift facilities, and 24/7 CCTV surveillance, we ensure that every student learns with confidence and comfort. Coupled with our Parent App and reliable school transportation, we maintain a seamless, transparent partnership with our parents.</p>
                <p>Education is a shared journey between the school, the student, and the home. I invite you to explore our campus, engage with our educators, and join us in shaping a bright, values-driven future for your child.</p>
              </div>

              <div className="flex items-center mb-8">
                <div>
                  <h4 className="font-semibold text-lg">MADHU KUMAR B V</h4>
                  <p className="text-gray-600">Principal, St. Michel's English School</p>
                </div>
              </div>

              <Link
                to="/about"
                className="inline-flex text-lg md:text-xl items-center text-primary-700 font-medium  hover:text-accent transition-colors"
              >
                Learn more about our school
                <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
