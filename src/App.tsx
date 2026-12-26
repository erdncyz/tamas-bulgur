/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { AnimatePresence, LazyMotion, MotionConfig } from "motion/react";
import AboutUs from "./components/AboutUs";
import Contact from "./components/Contact";
import DishFinder from "./components/DishFinder";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import MobileBar from "./components/MobileBar";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import { LanguageProvider, ThemeProvider } from "./contexts";
import { products } from "./data/products";

// İlk açılışı yavaşlatmasınlar diye ayrı dosyalarda, sayfa göründükten sonra iner.
const loadProductSheet = () => import("./components/ProductSheet");
const ProductSheet = lazy(loadProductSheet);
const loadMotionFeatures = () => import("./motionFeatures").then((module) => module.default);

const productFromHash = () => products.find((product) => `#${product.id}` === window.location.hash) ?? null;

/**
 * Açık ürün adres çubuğunda tutulur (ör. /#pilavlik-bulgur): telefonun geri tuşu
 * ürünü kapatır ve ürün bağlantısı paylaşılabilir.
 */
function useProductSheet() {
  const [product, setProduct] = useState(productFromHash);

  useEffect(() => {
    const sync = () => setProduct(productFromHash());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const open = useCallback((id: string) => {
    window.history.pushState({ productSheet: true }, "", `#${id}`);
    setProduct(productFromHash());
  }, []);

  const close = useCallback(() => {
    if (window.history.state?.productSheet) {
      window.history.back();
    } else {
      window.history.replaceState(null, "", window.location.pathname);
      setProduct(null);
    }
  }, []);

  return { product, open, close };
}

function AppContent() {
  const { product, open, close } = useProductSheet();

  useEffect(() => {
    const timer = window.setTimeout(loadProductSheet, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Products onOpen={open} />
        <DishFinder onOpen={open} />
        <AboutUs />
        <Features />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <Suspense>
        <AnimatePresence>
          {product && <ProductSheet key={product.id} product={product} onClose={close} />}
        </AnimatePresence>
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadMotionFeatures} strict>
        <ThemeProvider>
          <LanguageProvider>
            <AppContent />
          </LanguageProvider>
        </ThemeProvider>
      </LazyMotion>
    </MotionConfig>
  );
}
