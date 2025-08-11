export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 bg-white mt-24">
      <div className="max-w-7xl mx-auto px-6 py-8 text-sm text-gray-600 text-center">
        &copy; {new Date().getFullYear()} TrueMargin. All rights reserved.
      </div>
    </footer>
  );
}
