
export default function Home() {
  return (
    <div className="p-8 h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100 flex flex-col items-center text-center">
      <div className="max-w-[900px] ">
        <h1 className="text-white text-3xl sm:text-4xl ">Get started with Tailwind CSS</h1>
        <p className="m-4 dark:text-slate-400">
          Tailwind CSS works by scanning all of your HTML files, JavaScript components, and any other templates for class names, generating the corresponding styles and then writing them to a static CSS file.
        </p>
        <button className="bg-sky-500 text-white dark:bg-sky-400 dark:text-sky-950 px-4 py-2 rounded-lg font-medium mt-4 enabled:hover:bg-sky-800 ">Sign in</button>
      </div>
    </div>
  );
}
