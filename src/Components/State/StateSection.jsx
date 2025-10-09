import Container from "../Common/Container";

const StateSection = () => {
   const stats = [
     {
       title: 'Total Downloads',
       value: '29.6M',
       change: '21% More Than Last Month',
     },
     {
       title: 'Total Reviews',
       value: '906K',
       change: '46% More Than Last Month',
       
     },
     {
       title: 'Active Apps',
       value: '132+',
       change: '31 More Will Launch',
     },
   ];
  
  return (
    <section className="bg-[linear-gradient(var(--primary-gradient))] text-white py-20 px-6">
      <Container>
        <div className="max-w-10/12 mx-auto text-center">
          {/* Title */}
          <h2 className="text-3xl sm:text-5xl font-bold mb-12 w-full">
            Trusted By Millions. Built For You
          </h2>

          {/* Stats container */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-10">
            {stats.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col items-center p-3  `}
              >
                <p className="text-base text-white/70">{item.title}</p>
                <h3 className="text-4xl sm:text-5xl font-bold mt-2">
                  {item.value}
                </h3>
                <p className="text-sm text-white/60 mt-1">{item.change}</p>
              </div>
            ))}
          </div>
        </div>


      </Container>
    </section>
  );
}

export default StateSection