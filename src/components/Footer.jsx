export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white p-6 mt-10 text-center">
      <p>© {year} ShopEase. All rights reserved.</p>
    </footer>
  );
}