import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="p-10">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-lg">
          Email us at <a href="mailto:support@truemargin.io" className="text-blue-600">support@truemargin.io</a>
        </p>
      </main>
      <Footer />
    </>
  );
}
