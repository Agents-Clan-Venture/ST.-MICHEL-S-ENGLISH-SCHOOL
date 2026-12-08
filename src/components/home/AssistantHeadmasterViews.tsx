import React from "react";
import director from "/Home/director.jpg";
import ahm2 from "/Home/ahm2.jpg"

const AssistantHeadmasterViews: React.FC = () => {
  return (
    <>
      <section className="section bg-gray-50 -mr-6">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="animate-slide-up">
            <div className="lg:pr-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Director-cum-Advisor's Message
              </h2>

              <div className="mb-6 md:text-base text-sm font-semibold text-gray-700 space-y-4">
                <p>St. Michel's English School, established in 1981, is committed to providing quality education along with discipline, moral values and all-round development.</p>
                <p>Our vision is to nurture every child's talents, build confidence, encourage creativity and prepare students to face future challenges. We believe in creating responsible, knowledgeable and successful individuals.</p>
                <p>With the dedication of our teachers and the support of parents, we look forward to achieving greater heights.</p>
                <p className="italic text-primary-700">"Educating Minds, Building Character, Shaping Futures."</p>
              </div>

              <div className="flex items-center mb-8">
                <div>
                  <h4 className="font-semibold text-lg">MRS. VASANTHAMMA K</h4>
                  <p className="text-gray-600">Director-cum-Advisor, St. Michel's English School</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative max-w-md mx-auto">
              <img loading="lazy" decoding="async"
                src={director}
                alt="Director-cum-Advisor of St. Michel's"
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section bg-gray-50 -mt-16 -ml-7">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image */}
          <div className="animate-slide-up">
            <div className="relative max-w-md mx-auto">
              <img loading="lazy" decoding="async"
                src={ahm2}
                alt="Assistant Headmaster of St. Michel's"
                className="rounded-lg shadow-xl w-full h-auto object-cover"
              />
             
            </div>
          </div>

          {/* Right side - Text content */}
          <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="lg:pl-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Assistant Headmistress Views
              </h2>

              <div className="mb-6 md:text-base text-sm font-semibold text-gray-700 space-y-4">
                <p>
                  As a Assistant Headmistress of St. Michel's English School, I am
                  honored to share my perspective on our institution on our institution.
                  At our schoool, we prioritize student growth and well-being above
                  all else.
                </p>
                <p>
                  With a dynamic cirriculum , dedicated staff, and a nurturing
                  environment, we create an atmosphere where students are inspired
                  to learn, explore, and achieve their full potential. Join us at St.
                  Michel's English School and be a part of a vibrant community dedicated
                  to shaping future leaders and lifelong learners.
                </p>
                <p>
                  Moreover, our school prides itself on fostering a sense of community
                  and belonging. We celebrate diverisity, promote inclusivity, and
                  uphold values of respect, empathy, and integrity. Through our strong
                  bonds with students, staff, families, and the wider community, we
                  create a supportive network that nurtures growth and well-being.
                </p>
              </div>

              <div className="flex items-center mb-8">
                <div>
                  <h4 className="font-semibold text-lg">SMT GEETHA S M</h4>
                  <p className="text-gray-600">M.A., M.ED (Kannada)</p>
                  <p className="text-gray-600">Assistant Headmistress</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default AssistantHeadmasterViews;