'use client'
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import {cn } from "@/utils/cn"



  const musicSchoolTestimonials = [
  {
    quote:
      'Joining the tech school transformed my understanding of programming and helped me truly build real-world projects. The instructors are exceptional!',
    name: 'Alex Johnson',
    title: 'Fullstack Development Student',
  },
  {
    quote:
      "The community and support here are unmatched. I've grown not just as a Python programmer, but also as a problem solver, thanks to their comprehensive approach.",
    name: 'Samantha Lee',
    title: 'Python Student',
  },
  {
    quote:
      "This school gave me the skills and confidence to excel in data science. I'm endlessly grateful for the personalized guidance.",
    name: 'Michael Chen',
    title: 'Data Science Student',
  },
  {
    quote:
      'Finding the right mentor in web development can be challenging, but this school matched me with an instructor who truly understands my goals and challenges.',
    name: 'Emily Taylor',
    title: 'Web Development Student',
  },
  {
    quote:
      'The cloud computing and cybersecurity courses here opened my eyes to industry practices. Highly recommend for any aspiring tech professional!',
    name: 'Chris Morales',
    title: 'Cloud & Cybersecurity Student',
  },
];


function MusicSchoolTestimonials() {
  return (
    <div className="relative h-[40rem] w-full flex flex-col items-center justify-center overflow-hidden bg-black">
      
      {/* Grid background */}
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
        )}
      />

      {/* Radial gradient overlay to fade edges */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>

      {/* Heading */}
      <h2 className="relative z-20 text-3xl font-bold text-center mb-8 text-white">
        Hear our Harmony: Voices of success
      </h2>

      {/* Cards */}
      <div className="relative z-20 flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-6xl">
          <InfiniteMovingCards
            items={musicSchoolTestimonials}
            direction="right"
            speed="slow"
          />
        </div>
      </div>
    </div>
  );
}



export default MusicSchoolTestimonials