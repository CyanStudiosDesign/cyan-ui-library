import Footer from "../components/blocks/footer/Footer";
import MobileFooter from "../components/blocks/footer/MobileFooter";
import FooterColumn from "../components/blocks/footer/MobileFooter";

const Home = () => {
  return (
    <>
      <main className="h-screen w-full">
        <div>
          <Footer />
          <MobileFooter />
        </div>
      </main>
    </>
  );
};

export default Home;
