import { Suspense } from "react"
import { FaStar } from "react-icons/fa6"
import { MdOutlineFileDownload } from "react-icons/md"
import { Link, useLoaderData } from "react-router"
import Container from "../Common/Container"

const TrendingApps = () => {
  const data = useLoaderData()
  console.log(data)
  return (
    <section className="bg-[#F1F5E8] py-10 text-center">
      <Container>
        <div className="text-center space-y-3">
          <h3 className=" text-2xl md:text-5xl font-semibold text-[#001931]">
            Trending Apps
          </h3>
          <p className="text-xl font-normal text-[#627382]">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
        <Suspense fallback={<span>Loading.................</span>}>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-4">
            {data.map((app, index) => (
              <div
                key={index}
                className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200"
              >
                <div className="bg-black h-[316px] m-4 flex rounded-lg items-center justify-center">
                  <span className="text-gray-400 text-xl">{app.image}</span>
                </div>
                <div className="px-4 pb-4">
                  <h4 className="text-xl font-medium text-[#001931]">
                    {app.title}
                  </h4>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center space-x-2 text-[#00D390] bg-[#F1F5E8] py-1.5 px-2.5 rounded">
                      <MdOutlineFileDownload className="w-5 h-5" />
                      <span className="text-sm font-medium">
                        {app.downloads}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1 bg-[#FFF0E1] text-[#FF8811] py-1.5 px-2.5 rounded">
                      <FaStar className="w-5 h-5" />
                      <span className="text-sm font-medium">
                        {app.rating} Stars
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Suspense>
        <button>
          {/* button  */}
          <Link className="flex items-center w-[145px] gap-1 py-3 px-4 bg-[linear-gradient(var(--primary-gradient))] rounded-sm text-base text-white font-semibold justify-center">
            Show All
          </Link>
        </button>
      </Container>
    </section>
  );
}

export default TrendingApps