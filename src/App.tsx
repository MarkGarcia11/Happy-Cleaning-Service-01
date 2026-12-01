import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { ServicePage } from "./pages/ServicePage";
import { About } from "./pages/About";
import { ServiceAreas } from "./pages/ServiceAreas";
import { Contact } from "./pages/Contact";
import { RequestQuote } from "./pages/RequestQuote";
import { PrivacyPolicy, TermsAndConditions } from "./pages/Legal";
import { NotFound } from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="service-areas" element={<ServiceAreas />} />
          <Route path="contact" element={<Contact />} />
          <Route path="request-a-quote" element={<RequestQuote />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-and-conditions" element={<TermsAndConditions />} />
          {/* Service pages — the static routes above take priority; this
              dynamic segment resolves the service slug from the registry. */}
          <Route path=":slug" element={<ServicePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}