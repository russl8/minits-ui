"use client";
import TextEditor from "./components/textEditor/TextEditor";
import ResultView from "./components/resultView/ResultView";
import { CompilationResultProvider } from "./components/context/CompilationResultProvider";
import { CodeContextProvider } from "./components/context/CodeContextProvider";
import { LoadingContextProvider } from "./components/context/LoadingContextProvider";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { useAutoDemo } from "./components/lib/useAutoDemo";

// lives inside the providers so it can use their contexts
const AutoDemo = () => {
  useAutoDemo();
  return null;
};

export default function Home() {
  return (
    <div className="h-dvh flex flex-col">
      <CompilationResultProvider>
        <CodeContextProvider>
          <LoadingContextProvider>
            <AutoDemo />
            <Header />
            <main className="flex-1 min-h-0 flex">
              {/* desktop: editor left, output right */}
              <div className="hidden lg:block w-[60%] border-r border-line">
                <TextEditor />
              </div>
              <div className="hidden lg:flex flex-1 min-w-0">
                <ResultView isSmall={false} />
              </div>

              {/* phones: the editor is one of the tabs */}
              <div className="lg:hidden flex flex-1 min-w-0">
                <ResultView isSmall={true} />
              </div>
            </main>
          </LoadingContextProvider>
        </CodeContextProvider>
      </CompilationResultProvider>
      <Footer />
    </div>
  );
}
