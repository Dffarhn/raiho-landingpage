import Nav from "./Nav";
import Footer from "./Footer";

export default function Article({ title, children }) {
  return (
    <div className="flex min-h-svh flex-col">
      <Nav />
      <main className="wrap flex-1 py-16 sm:py-24">
        <h1 className="title">{title}</h1>
        <div className="mt-8 max-w-[42rem] text-lg text-secondary [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:text-text [&_h2+p]:mt-3 [&_p+p]:mt-4 [&>dl+p]:mt-10">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
