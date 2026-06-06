import { notFound } from "next/navigation";
import { colleges } from "@/data/colleges";

interface Props {
  params: {
    id: string;
  };
}

export default async function CollegeDetailPage({
  params,
}: Props) {

  const resolvedParams = await params;

const college = colleges.find(
  (c) => c.id === resolvedParams.id
);

  if (!college) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f8f8f8] text-black">

      {/* HERO SECTION */}
      <section className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="flex flex-col gap-6">

            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm font-medium">
                #{college.ranking} Ranked
              </span>

              <span className="px-3 py-1 rounded-full bg-white/10 text-zinc-300 text-sm">
                ⭐ {college.rating}
              </span>
            </div>

            <div>
              <h1 className="text-5xl lg:text-6xl font-semibold tracking-tight mb-4">
                {college.name}
              </h1>

              <p className="text-zinc-400 text-lg">
                {college.location.city}, {college.location.country}
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* LEFT */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm">

              <h2 className="text-2xl font-semibold mb-6">
                Overview
              </h2>

              <p className="text-zinc-600 leading-relaxed">
                {college.name} is one of the leading universities known for
                academic excellence, strong placements, and industry-focused
                learning experiences.
              </p>

            </div>

            {/* RIGHT */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">

              <h3 className="text-xl font-semibold mb-6">
                Quick Facts
              </h3>

              <div className="space-y-5">

                <div>
                  <p className="text-sm text-zinc-500 mb-1">
                    Established
                  </p>

                  <p className="font-medium">
                    {college.established}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-zinc-500 mb-1">
                    Average Package
                  </p>

                  <p className="font-medium">
                    {college.placements.averagePackage}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-zinc-500 mb-1">
                    Highest Package
                  </p>

                  <p className="font-medium">
                    {college.placements.highestPackage}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-zinc-500 mb-1">
                    Placement Rate
                  </p>

                  <p className="font-medium">
                    {college.placements.placementRate}%
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* COURSES */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <h2 className="text-3xl font-semibold mb-8">
            Courses Offered
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {college.courses.map((course, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >

                <h3 className="text-xl font-medium mb-3">
                  {course.name}
                </h3>

                <p className="text-zinc-600">
                  Annual Fees: ₹
                  {course.feesPerYear.toLocaleString()}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* RECRUITERS */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <h2 className="text-3xl font-semibold mb-8">
            Top Recruiters
          </h2>

          <div className="flex flex-wrap gap-4">

            {college.placements.topRecruiters.map(
              (company, index) => (
                <div
                  key={index}
                  className="px-5 py-3 rounded-xl bg-black text-white text-sm font-medium"
                >
                  {company}
                </div>
              )
            )}

          </div>

        </div>
      </section>

    </main>
  );
}