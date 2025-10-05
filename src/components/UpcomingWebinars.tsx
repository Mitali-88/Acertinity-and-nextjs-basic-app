'use client'
import Link from "next/link"
import { HoverEffect } from "./ui/card-hover-effect";

function UpcomingWebinars() {

  const featuredWebinars = [
  {
    title: 'Introduction to Fullstack Development',
    description:
      'Explore the fundamentals of fullstack development and learn how to build complete web applications.',
    slug: 'introduction-to-fullstack-development',
    isFeatured: true,
  },
  {
    title: 'Mastering Python Programming',
    description:
      'Learn Python from basics to advanced concepts and start building powerful applications.',
    slug: 'mastering-python-programming',
    isFeatured: true,
  },
  {
    title: 'Data Structures & Algorithms Deep Dive',
    description:
      'Understand essential computer science concepts to solve complex problems efficiently.',
    slug: 'data-structures-algorithms-deep-dive',
    isFeatured: true,
  },
  {
    title: 'Web Development with React',
    description:
      'Learn to create dynamic and interactive web applications using React and modern JavaScript.',
    slug: 'web-development-with-react',
    isFeatured: true,
  },
  {
    title: 'Cloud Computing & AWS Basics',
    description:
      'Get started with cloud computing and learn how to deploy applications using AWS.',
    slug: 'cloud-computing-aws-basics',
    isFeatured: true,
  },
  {
    title: 'Cybersecurity Essentials',
    description:
      'Learn the fundamentals of cybersecurity and how to protect systems from digital threats.',
    slug: 'cybersecurity-essentials',
    isFeatured: true,
  },
];


  return (
    <div className="p-12 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">FEATURED WEBINARS</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">Enhance Your Musical Journey</p>
        </div>

        <div className="mt-10">
          <HoverEffect
          items={featuredWebinars.map(webinar => (
            {
              title: webinar.title,
              description: webinar.description,
              link: '/'
            }
          ))}
          />
        </div>

        <div className="mt-10 text-center">
          <Link href={"/"}
          className="px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200"
          >
            View All webinars
          </Link>
        </div>
      </div>
    </div>
  )
}

export default UpcomingWebinars