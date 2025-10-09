import { Hero } from "../Components/Hero/Hero"
import StateSection from "../Components/State/StateSection"
import TrendingApps from "../Components/Treading/TrendingApps"

const Home = () => {
  return (
    <section>
      <Hero/>
      <StateSection/>
      <TrendingApps/>
    </section>
  )
}

export default Home