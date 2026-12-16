import Layout from "../Layout";
import Header from "../Sections/Header/Header";
import SassTwoBanner from "../Sections/Banner/SassTwoBanner/SassTwoBanner";
import CustomerStory from "../Sections/SassLandingTwo/CustomerStory/CustomerStory";
import TopNotch from "../Sections/SassLandingTwo/TopNotch/TopNotch";
import SassTwoChoos from "../Sections/SassLandingTwo/SassTwoChoose/SassTwoChoos";
import BrandSlider from "../Components/BrandSlider/BrandSlider";
import Seamless from "../Sections/SassLandingTwo/Seamless/Seamless";
import HappyCustomers from "../Sections/SassLanding/HappyCustomers/HappyCustomers";
import FooterOne from "../Sections/Footer/FooterOne";
import GetApp from "../Sections/GetApp/GetApp";

const Home = () => {
  return (
    <Layout pageTitle={"Centa HR - Home"} scrollVariant={"sass"}>
      <div className="sass-landing-body body-container">
        <Header variant={"sass"} />
        <SassTwoBanner />
        <CustomerStory />
        <TopNotch />
        <SassTwoChoos />
        <BrandSlider
          sliderClass="sass"
          titleClass="brands-section-title brands-section-title-index2"
        />
        <Seamless />
        <HappyCustomers />
        <GetApp />
        <FooterOne />
      </div>
    </Layout>
  );
};

export default Home;
