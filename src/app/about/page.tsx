import Header from '../components/Header';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="p-10">
        <h1 className="text-4xl font-bold mb-4">About TrueMargin</h1>
        <p className="text-lg text-gray-700">
          TrueMargin exists to bring world-class credit pricing tools to smaller banks and lenders. Built by bankers, for bankers.
        </p>
      </main>
      <Footer />
    </>
  );
}
