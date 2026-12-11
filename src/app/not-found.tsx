import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="h-section mt-3 text-navy-900">This page could not be found.</h1>
      <p className="lead mt-3">The page may have moved. Try one of our main sections.</p>
      <div className="mt-8 flex justify-center gap-3"><Link href="/" className="btn btn-dark">Home</Link><Link href="/services" className="btn btn-outline">Services</Link></div>
    </div>
  );
}
