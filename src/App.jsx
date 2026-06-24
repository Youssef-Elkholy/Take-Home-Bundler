import Accordion from "./components/Accordion/Accordion";
import bundleData from "./data/bundleData";
import ReviewPanel from "./components/ReviewPanel/ReviewPanel";

// css file
import "./App.css";

function App() {
  return (
    <main className="container my-5">
      <h1 className="mobile-header-text">Let’s get started!</h1>
      <div className="row">
        <div className="col-xs-12 col-md-12 col-lg-7 col-xxl-12 mb-3">
          <Accordion categories={bundleData.categories} />
        </div>
        <div className="col-xs-12 col-md-12 col-lg-5 col-xxl-12">
          <ReviewPanel />
        </div>
      </div>
    </main>
  );
}

export default App;
