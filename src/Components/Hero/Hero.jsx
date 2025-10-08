import { FaAppStore, FaGooglePlay } from 'react-icons/fa';
import Container from '../Common/Container';
import hero from '../../assets/hero.png';
import { Link } from 'react-router';
import playStore from '../../assets/play-store.png'
import appStore from '../../assets/app-store.png'

export const Hero = () => {
  return (
    <section className="bg-[D2D2D2] py-5 md:py-20">
      <Container>
        <div className="md:w-2/3 mx-auto text-center">
          <h1 className=" text-[#001931] text-4xl md:text-7xl font-normal md:leading-20  md:w-2/3 mx-auto mb-4">
            We Build{' '}
            <span className="bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] bg-clip-text text-transparent">
              Productive
            </span>{' '}
            Apps
          </h1>
          <p className="md:text-xl leading-8 font-normal text-[#627382]">
            AtHERO.IO, we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting.Our goal is to turn your ideas
            into digital experiences that truly make an impact.
          </p>

          {/* button  */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 my-5 md:my-10">
            {/* Google Play */}
            <Link
              to="https://play.google.com/store/games?hl=en_US"
              target="_blank"
              className="flex items-center justify-center gap-2.5 py-4 px-6 text-lg sm:text-xl text-[#001931] rounded-md font-semibold border border-[#D2D2D2]/70 hover:bg-[#f5f5f5] transition-colors"
            >
              <img
                src={playStore}
                alt="Google Play"
                className="w-6 h-6 sm:w-7 sm:h-7"
              />
              <span>Google Play</span>
            </Link>

            {/* App Store */}
            <Link
              to="https://www.apple.com/app-store/"
              target="_blank"
              className="flex items-center justify-center gap-2.5 py-4 px-6 text-lg sm:text-xl text-[#001931] rounded-md font-semibold border border-[#D2D2D2]/70 hover:bg-[#f5f5f5] transition-colors"
            >
              <img
                src={appStore}
                alt="App Store"
                className="w-6 h-6 sm:w-7 sm:h-7"
              />
              <span>App Store</span>
            </Link>
          </div>

          <div className=''>
            <img src={hero} />
          </div>
        </div>
      </Container>
    </section>
  );
};
